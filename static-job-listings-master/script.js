const job = {
  company: "Photosnap",
  position: "Senior Frontend Developer",
  postedAt: "1d ago",
  contract: "Full Time",
  location: "USA only",
  role: "Frontend",
  level: "Senior",
  languages: ["HTML", "CSS", "JavaScript"]
};
const jobList = document.querySelector("#job-listings");

jobList.innerHTML = `
  <article class="job-card">
    <h2>${job.position}</h2>
    <p>${job.company}</p>
    <p>${job.postedAt} · ${job.contract} · ${job.location}</p>

    <div class="job-tags">
      <span>${job.role}</span>
      <span>${job.level}</span>
      <span>HTML</span>
      <span>CSS</span>
      <span>JavaScript</span>
    </div>
  </article>
`;