document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);
  const form = $("tripForm");
  const destinationInput = $("destination");
  const destinationList = $("destinationList");
  const loading = $("loading");
  const errorBox = $("errorBox");
  const resultsArea = $("resultsArea");

  Object.values(DESTINATIONS).forEach(d => {
    const option = document.createElement("option");
    option.value = d.name;
    destinationList.appendChild(option);
  });

  destinationInput.addEventListener("input", updatePreview);
  $("budget").addEventListener("input", updatePreview);
  $("days").addEventListener("change", updatePreview);
  $("style").addEventListener("change", updatePreview);

  function updatePreview(){
    const destination = destinationInput.value.trim() || "Goa, India";
    const days = $("days").value;
    const budget = Number($("budget").value || 25000);
    const style = $("style").value;
    $("previewDestination").textContent = destination;
    $("previewDays").textContent = days;
    $("previewBudget").textContent = formatINR(budget);
    $("previewStyle").textContent = capitalize(style);
    const usage = Math.min(96, Math.max(35, Math.round((budget / 35000) * 100)));
    $("previewBar").style.width = usage + "%";
  }

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const plan = readForm();
    if(!plan.destination){ showError("Please enter a destination."); return; }
    if(plan.budget < 1000){ showError("Please enter a budget of at least ₹1,000."); return; }

    hideError();
    resultsArea.classList.add("hidden");
    loading.classList.remove("hidden");
    $("submitBtn").textContent = "Generating plan…";
    $("submitBtn").disabled = true;

    let result;
    try {
      result = await generatePlan(plan);
    } catch(err) {
      result = localPlan(plan);
    }

    setTimeout(() => {
      loading.classList.add("hidden");
      $("submitBtn").textContent = "Generate AI travel plan";
      $("submitBtn").disabled = false;
      renderPlan(plan, result);
      resultsArea.classList.remove("hidden");
      document.getElementById("results").scrollIntoView({behavior:"smooth"});
    }, 900);
  });

  function readForm(){
    return {
      destination: destinationInput.value.trim(),
      startDate: $("startDate").value,
      days: Number($("days").value),
      budget: Number($("budget").value),
      travelers: Number($("travelers").value || 1),
      food: $("food").value,
      style: $("style").value,
      transport: $("transport").value,
      interests: $("interests").value.trim()
    };
  }

  async function generatePlan(plan){
    try {
      const response = await fetch("http://127.0.0.1:5000/api/plan", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(plan)
      });
      if(!response.ok) throw new Error("AI service unavailable");
      const data = await response.json();
      if(!data || !data.places || !data.restaurants) throw new Error("Invalid AI response");
      return data;
    } catch(err) {
      return localPlan(plan);
    }
  }

  function findDestination(plan){
    const query = plan.destination.toLowerCase();
    const keys = Object.keys(DESTINATIONS);
    const direct = keys.find(k => query.includes(k));
    if(direct) return DESTINATIONS[direct];
    const match = keys.find(k => DESTINATIONS[k].name.toLowerCase().includes(query));
    return match ? DESTINATIONS[match] : DESTINATIONS["goa"];
  }

  function localPlan(plan){
    const base = findDestination(plan);
    const multiplier = plan.style === "luxury" ? 1.55 : plan.style === "budget" ? .72 : 1;
    const peopleFactor = Math.max(1, plan.travelers * .75);
    const cost = Object.fromEntries(
      Object.entries(base.cost).map(([key,value]) => [key, Math.round(value * multiplier * peopleFactor)])
    );
    const total = Object.values(cost).reduce((a,b)=>a+b,0);

    return {
      destination: base.name,
      summary: base.summary,
      places: base.places,
      restaurants: filterRestaurants(base.restaurants, plan.food),
      itinerary: buildItinerary(base, plan),
      budget: cost,
      total,
      tips: FALLBACK_TIPS,
      source: "Offline smart planner"
    };
  }

  function filterRestaurants(restaurants, preference){
    if(preference === "any") return restaurants;
    const filtered = restaurants.filter(r => r.food.toLowerCase().includes(preference.replace("-"," ")));
    return filtered.length ? filtered : restaurants;
  }

  function buildItinerary(base, plan){
    const days = [];
    const places = base.places;
    const restaurants = base.restaurants;
    for(let i=0;i<plan.days;i++){
      const p1 = places[i % places.length];
      const p2 = places[(i+1) % places.length];
      const r1 = restaurants[i % restaurants.length];
      const r2 = restaurants[(i+2) % restaurants.length];
      days.push({
        day:i+1,
        title:`Day ${i+1}: ${p1.type} & local experiences`,
        activities:[
          `Morning: Visit ${p1.name} — ${p1.desc}`,
          `Afternoon: Explore ${p2.name} and nearby local areas.`,
          `Evening: Dinner at ${r1.name}, known for ${r1.food}.`,
          `Optional: Try ${r2.name} for a different dining experience.`
        ]
      });
    }
    return days;
  }

  function renderPlan(plan, result){
    $("resultTitle").textContent = result.destination || plan.destination;
    $("resultSummary").textContent = `${plan.days}-day ${plan.style} trip for ${plan.travelers} traveler(s). ${result.summary || ""}`;

    $("placesGrid").innerHTML = result.places.map(placeCard).join("");
    $("restaurantGrid").innerHTML = result.restaurants.map(restaurantCard).join("");
    $("itineraryList").innerHTML = result.itinerary.map(dayCard).join("");
    renderBudget(plan, result);
    $("travelTips").innerHTML = `<h4>Travel tips</h4><ul>${result.tips.map(t=>`<li>${t}</li>`).join("")}</ul>`;
  }

  function placeCard(p){
    return `<article class="place">
      <div class="place-img" style="background-image:url('${p.image}')"></div>
      <div class="place-body">
        <span class="tag">${p.type}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="meta"><span>⭐ ${p.rating}</span><span>🎟️ ${p.price}</span></div>
      </div>
    </article>`;
  }

  function restaurantCard(r){
    return `<article class="restaurant">
      <div class="restaurant-body">
        <span class="tag">${r.food}</span>
        <h3>${r.name}</h3>
        <p>${r.desc}</p>
        <div class="meta"><span>📍 ${r.area}</span><span>⭐ ${r.rating}</span><span>💰 ${r.price}</span></div>
      </div>
    </article>`;
  }

  function dayCard(day){
    return `<article class="day">
      <h3><span>${day.title}</span><span class="tag">Day ${day.day}</span></h3>
      <ul>${day.activities.map(a=>`<li><strong>${a.split(":")[0]}:</strong> ${a.split(":").slice(1).join(":").trim()}</li>`).join("")}</ul>
    </article>`;
  }

  function renderBudget(plan, result){
    const labels = {travel:"Travel",stay:"Stay",food:"Food",activities:"Activities",local:"Local transport"};
    const colors = {travel:"#5b8cff",stay:"#22d3ee",food:"#f59e0b",activities:"#a78bfa",local:"#34d399"};
    const total = result.total || Object.values(result.budget).reduce((a,b)=>a+b,0);
    $("budgetBars").innerHTML = Object.entries(result.budget).map(([key,value]) => {
      const percent = total ? Math.round((value/total)*100) : 0;
      return `<div class="budget-bar">
        <div class="budget-bar-top"><span>${labels[key] || key}</span><span>${formatINR(value)} · ${percent}%</span></div>
        <div class="bar"><div style="width:${percent}%;background:${colors[key] || "#5b8cff"}"></div></div>
      </div>`;
    }).join("");
    $("totalCost").textContent = formatINR(total);
    const diff = plan.budget - total;
    $("budgetStatus").innerHTML = diff >= 0
      ? `<span style="color:var(--good)">Good news: your plan is about ${formatINR(diff)} under budget.</span>`
      : `<span style="color:var(--danger)">This plan may exceed your budget by ${formatINR(Math.abs(diff))}. Consider fewer paid activities or budget accommodation.</span>`;
  }

  document.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(p=>p.classList.remove("active"));
      tab.classList.add("active");
      $(`tab-${tab.dataset.tab}`).classList.add("active");
    });
  });

  $("printBtn").addEventListener("click", () => window.print());

  function showError(message){
    errorBox.textContent = message;
    errorBox.classList.remove("hidden");
  }
  function hideError(){ errorBox.classList.add("hidden"); }
  function formatINR(value){ return "₹" + Number(value || 0).toLocaleString("en-IN"); }
  function capitalize(value){ return value.charAt(0).toUpperCase() + value.slice(1); }

  updatePreview();
});
