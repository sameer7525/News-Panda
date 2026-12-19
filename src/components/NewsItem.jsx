export default function NewsItem(props) {

  let { title, description, imageUrl, newsUrl, author, date, source } = props;
  return (
    <div className="my-4">
      <section className="relative flex flex-col rounded-lg border border-gray-600 bg-black">
        <span className="absolute left-[80%] top-0 z-[1] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-red-600 px-2.5 py-1 text-xs font-bold text-white">
          {source}
        </span>
        <img
          src={!imageUrl ? "https://thumbs.dreamstime.com/b/high-tech-data-capture-square-blocks-collected-cubic-array-against-background-digital-field-d-blockchain-217085823.jpg" : imageUrl}
          className="w-full rounded-t-lg"
          alt="..."
        />
        <div className="p-4">
          <h4 className="mb-2 text-xl font-semibold text-white">{title}...</h4>
          <p className="mb-4 text-gray-700">{description}...</p>
          <p className="mb-4 text-sm text-gray-500">By {!author ? "unknown" : author} at {new Date(date).toGMTString()}</p>
          <a href={newsUrl} target="_blank" rel="noreferrer" className="inline-block rounded-full bg-neutral-900 px-4 py-1 text-sm text-orange-500 hover:bg-neutral-800">
            Read More🪧
          </a>
        </div>
      </section>
    </div>
  )
}