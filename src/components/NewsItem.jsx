import React, { Component } from 'react'

export class NewsItem extends Component {
  // constructor(){
  //   super();
  // }



  render() {
    let { title, description, imageUrl, newsUrl, author, date } = this.props;
    return (
      <div className='my-3'>
        <section className="card" style={{ width: "15rem" }}>
          <img src={!imageUrl ? "https://thumbs.dreamstime.com/b/high-tech-data-capture-square-blocks-collected-cubic-array-against-background-digital-field-d-blockchain-217085823.jpg" : imageUrl} className="card-img-top" alt="..." />
          <div className="card-body">
            <h4 className="card-title">{title}...</h4>
            <p className="card-text">{description}...</p>
            <p className='card-text'><small className='text-muted'>By {!author ? "unknown" : author} at {new Date(date).toGMTString()}</small></p>
            <a href={newsUrl} target='_blank' className="btn-solid theme-primary">Read More</a>
          </div>
        </section>
      </div>
    )
  }
}

export default NewsItem
