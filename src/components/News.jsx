
import React, { useState, useEffect } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import InfiniteScroll from 'react-infinite-scroll-component';

const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const updateNews = async () => {
    props.setProgress(10);
    try {
      let url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pagesize}`;
      setLoading(true);
      let data = await fetch(url);
      props.setProgress(30);
      let parsData = await data.json();
      props.setProgress(70);
      setArticles(parsData.articles);
      setTotalResults(parsData.totalResults);
    }
    catch (error) {
      console.error(error);
    }
    setLoading(false);
    props.setProgress(100);
  }

  useEffect(() => {
    updateNews();
  }, [props.category]);

  const fetchMoreData = async () => {
    setPage(page + 1);
    try {
      let url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=${props.apiKey}&page=${page + 1}&pageSize=${props.pagesize}`;
      let data = await fetch(url);
      let parsData = await data.json();
      if (!parsData.articles?.length) {
        setTotalResults(articles.length); 
        return;
      }
      setArticles(articles.concat(parsData.articles));
      setTotalResults(parsData.totalResults);
    } catch (error) {
      console.error(error);
      setTotalResults(articles.length);
    }
  }

  return (
    <div className="p-4 pb-4 pt-20 bg-black">
      <h1 className="mb-9 text-center text-3xl font-bold text-white md:text-4xl">
        NewsPanda - Top Headlines
      </h1>
      {loading && <Spinner />}
      <InfiniteScroll
        dataLength={articles.length}
        next={fetchMoreData}
        hasMore={articles.length < totalResults}
        loader={<Spinner />}
      >
        <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {!loading && articles.map((elem) => (
            <div key={elem.url}>
              <NewsItem
                title={elem.title ? elem.title.slice(0, 44) : ""}
                description={elem.description ? elem.description.slice(0, 88) : ""}
                imageUrl={elem.urlToImage}
                newsUrl={elem.url}
                author={elem.author}
                date={elem.publishedAt}
                source={elem.source.name}
              />
            </div>
          ))}
        </div>
      </InfiniteScroll>
    </div>
  )

}

export default News