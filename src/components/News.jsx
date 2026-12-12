import React, { Component } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
// import PropTypes from 'prop-types'
import InfiniteScroll from 'react-infinite-scroll-component';

export class News extends Component {



  constructor() {
    super();
    // console.log("Hello i am a constructor from new component");
    this.state = {
      articles: [],
      loading: false,
      page: 1,
      totalResults: 0
    }
  }

  async updateNews() {
    this.props.setProgress(10);
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pagesize}`;
    this.setState({ loading: true })
    let data = await fetch(url);
     this.props.setProgress(30);
    let parsData = await data.json()
    this.props.setProgress(70);
    this.setState({ articles: parsData.articles, totalResults: parsData.totalResults, loading: false })

    this.props.setProgress(100);

  }

  async componentDidMount() {
    this.updateNews()
  }

  async componentDidUpdate(prevProps) {
    if (prevProps.category !== this.props.category) {
      this.updateNews();
    }
  }


  // handlePrevClick = async () => {
  //   let url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=2ad7cb6b6385406386ce45fe1ef4c867&page=${this.state.page - 1}&pageSize=${this.props.pagesize}`;
  //   this.setState({ loading: true })
  //   let data = await fetch(url);
  //   let parsData = await data.json()

  //   this.setState({
  //     page: this.state.page - 1,
  //     articles: parsData.articles,
  //     loading: false
  //   })
  //   // this.setState({page:this.state.page-1})
  //   // this.updateNews();
  // }

  // handleNextClick = async () => {
  //   let url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=2ad7cb6b6385406386ce45fe1ef4c867&page=${this.state.page + 1}&pageSize=${this.props.pagesize}`;
  //   this.setState({ loading: true })
  //   let data = await fetch(url);
  //   let parsData = await data.json()

  //   this.setState({
  //     page: this.state.page + 1,
  //     articles: parsData.articles,
  //     loading: false
  //   })

  // }

  fetchMoreData = async () => {
    this.setState({ page: this.state.page + 1 })
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pagesize}`;
    // this.setState({ loading: true })
    let data = await fetch(url);
    let parsData = await data.json()
    this.setState({
      articles: this.state.articles.concat(parsData.articles),
      totalResults: parsData.totalResults,
      // loading: false
    })
  }

  render() {
    return (
      <div className='container my-3'>
        <h1 className='text-center'>NewsPanda - Top Headlines</h1>
        {this.state.loading && <Spinner />}
        <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
          hasMore={this.state.articles.length !== this.state.totalResults}
          loader={<Spinner />}
        >
          <div className="container">
            <div className='row'>
              {this.state.articles.map((elem) => {
                return <div className="col-4" key={elem.url}>
                  <NewsItem title={elem.title ? elem.title.slice(0, 44) : ""} description={elem.description ? elem.description.slice(0, 88) : ""}
                    imageUrl={elem.urlToImage} newsUrl={elem.url} author={elem.author} date={elem.publishedAt} />
                </div>
              })}
            </div>
          </div>
        </InfiniteScroll>

      </div>
    )
  }
}

export default News
