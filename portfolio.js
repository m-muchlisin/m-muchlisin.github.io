
const preview=document.getElementById('image-dialog'), large=document.getElementById('large-image');
document.querySelectorAll('.project-image').forEach(button=>button.addEventListener('click',()=>{const img=button.querySelector('img');large.src=img.src;large.alt=img.alt;preview.showModal()}));
document.getElementById('close-preview').addEventListener('click',()=>preview.close());
preview.addEventListener('click',event=>{if(event.target===preview)preview.close()});
preview.addEventListener('close',()=>{large.removeAttribute('src');large.alt=''});

// Dedicated public project case studies; the dashboard has its own live demo link.
const projectRepositories = {
  "Financial Performance & Cash Flow Dashboard": "financial-performance-dashboard",
  "Academic Scheduling & Operational Dashboard": "academic-scheduling-dashboard",
  "Ride-Hailing Adoption & Behavioral Analytics with Longitudinal Data": "ride-hailing-adoption-analysis",
  "Customer Segmentation & Behavioral Analytics": "customer-segmentation",
  "Consumer Behavior & Demand Dynamics": "consumer-demand-analysis",
  "Latent Factor Modeling & Multidimensional Analytics": "latent-factor-modeling"
};
document.querySelectorAll(".project-content").forEach(card => {
  const title = card.querySelector("h3")?.textContent.trim();
  const repo = projectRepositories[title];
  const detail = card.querySelector("details");
  if (!repo || !detail) return;
  const link = document.createElement("a");
  link.href = "https://github.com/m-muchlisin/" + repo;
  link.className = "btn secondary project-cta";
  link.textContent = "View GitHub repository ↗";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "View GitHub repository for " + title);
  detail.before(link);
});
