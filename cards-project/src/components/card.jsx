function Card(props) {
  return (
    <div className="card w-72 rounded-xl bg-gray-900 p-5 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
      <div className="card-header flex items-center gap-3 border-b border-gray-700 pb-4">
        <img
          src={props.brandLogo}
          alt=""
          className="h-11 w-11 rounded-md bg-white object-contain p-1"
        />
        <div>
          <h2 className="text-sm font-semibold">{props.companyName}</h2>
          <span className="text-xs text-gray-400">{props.datePosted}</span>
        </div>
      </div>

      <div className="card-body py-4">
        <h1 className="text-lg font-bold">{props.post}</h1>
        <p className="mt-1 text-sm text-gray-400">{props.location}</p>

        <div className="mt-3 flex gap-2">
          <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
            {props.tag1}
          </span>
          <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-400">
            {props.tag2}
          </span>
        </div>
      </div>

      <div className="card-footer flex items-center justify-between border-t border-gray-700 pt-4">
        <span className="font-semibold">{props.pay}</span>
        <button className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-900 transition hover:bg-gray-200">
          Apply Now
        </button>
      </div>
    </div>
  );
}

export default Card;
