import jobOpenings from "./data/job_openings";
import Card from "./components/card";
function App() {
  return (
    <div className="flex min-h-screen flex-wrap justify-center gap-6 bg-gray-950 p-8">
      {jobOpenings.map(function (job, idx) {
        return (
          <Card
            key={idx}
            brandLogo={job.brandLogo}
            companyName={job.companyName}
            datePosted={job.datePosted}
            post={job.post}
            tag1={job.tag1}
            tag2={job.tag2}
            pay={job.pay}
            location={job.location}
          />
        );
      })}
    </div>
  );
}

export default App;
