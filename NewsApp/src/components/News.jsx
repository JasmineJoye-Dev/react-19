import React, { useState } from 'react'
import NewsItems from './NewsItems';
import Spinner from './Spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";
import { useSearchParams } from 'react-router';

const News=(props)=> {
  const [article, setarticle] = useState([])
  const [loading, setloading] = useState(true)
  const [totalResult, settotalResult] = useState(0)

    // constructor(props) {
    //     super(props);
    //     this.state = {
    //         article: [],
    //         loading: true,
    //         page: 1,
    //         totalResults: 0
    //     }
    //     document.title = `${this.FirstLetterCapitalize(props.category)} - NewsApp`;

    // }
    // FirstLetterCapitalize(string) {
    //     return string.charAt(0).toUpperCase() + string.slice(1);
    // }
    // async NewsUpdate() {
    //     let url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=97882e7267ae42c1b6fee87d939ce9cf&page=${this.state.page}&pageSize=${props.pageSize}`;
    //     this.setState({ loading: true })
    //     let data = await fetch(url);
    //     let response = await data.json()
    //     // console.log(response.articles)
    //     // console.log(response.totalResults)
    //     this.setState({ article: response.articles, totalResults: response.totalResults, loading: false })
    // }
    // fetchMoreData = async () => {
    //     this.setState({ page: this.state.page + 1 });
    //     let url = `https://gnews.io/api/v4/top-headlines?category=${props.category}&lang=en&apikey=${props.ApiKey}`;
    //     let data = await fetch(url);
    //     let response = await data.json()
    //     setarticle(response.articles)
    //     set
    //     this.setState({
    //         article: this.state.article.concat(response.articles),
    //         totalResults: response.totalResults
    //     })
    // }

 const componentDidMount=async ()=> {
        props.SetProgress(0)
        let url = `https://gnews.io/api/v4/top-headlines?category=${props.category}&lang=en&apikey=${props.ApiKey}`;
        this.setState({ loading: true })
         props.SetProgress(10)
        let data = await fetch(url);
            props.SetProgress(20)
        let response = await data.json()
            props.SetProgress(30)
        setarticle(response.articles)
        settotalResult(response.totalResult)
        setloading(false)
      props.SetProgress(100)
    }
    // HandlePreBtn = async () => {
    //     console.log("previous")
    //     // let url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=97882e7267ae42c1b6fee87d939ce9cf&page=${this.state.page - 1}&pageSize=${props.pageSize}`
    //     // this.setState({ loading: true })
    //     // let data = await fetch(url);
    //     // let response = await data.json();
    //     // this.setState({
    //     //     page: this.state.page - 1,
    //     //     article: response.articles,
    //     //     loading: false
    //     // })
    //     this.setState({ page: this.state.page - 1 })
    //     this.NewsUpdate()
    // }
    // HandleNextBtn = async () => {
    //     // if (!this.state.page + 1 > Math.ceil(this.state.totalResults / props.pageSize)) {
    //     //  else {
    //     //     let url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=97882e7267ae42c1b6fee87d939ce9cf&page=${this.state.page + 1}&pageSize=${props.pageSize}`
    //     //     this.setState({ loading: true })
    //     //     let data = await fetch(url);
    //     //     let response = await data.json();
    //     //     this.setState({
    //     //         page: this.state.page + 1,
    //     //         article: response.articles,
    //     //         loading: false
    //     //     })
    //     // }
    //     this.setState({ page: this.state.page + 1 })
    //     this.NewsUpdate()
    //     // }
    // }

   

        return (
            <div className="container my-3">
                <h1 className="text-center" style={{ margin: "30px 0px" }}>NewsApp - Top {this.FirstLetterCapitalize(props.category)} Headlines</h1>
                {this.state.loading && <Spinner />}
                <InfiniteScroll dataLength={this.state.article.length} next={this.fetchMoreData} hasMore={this.state.article.length !== this.state.totalResults} loader={<Spinner />}>
                    <div className='row mx-3'>
                        {this.state.article.map((element) => {
                            return <div className="col-md-4 my-3" key={element.url}>
                                <NewsItems title={element.title ? element.title.slice(0, 45) : ""} description={element.description ? element.description.slice(0, 100) : ""} author={element.author} imageUrl={element.image} newsUrl={element.url} date={element.publishedAt} source={element.source.name} />
                            </div>
                        })}
                    </div>
                </InfiniteScroll>
                {/* <div className="container d-flex justify-content-between">
                    <button type="button" disabled={this.state.page <= 1} className="btn btn-dark" onClick={this.HandlePreBtn}>&#8592;Previous</button>
                    <button type="button" disabled={this.state.page + 1 > Math.ceil(this.state.totalResults / props.pageSize)} className="btn btn-dark mx-3" onClick={this.HandleNextBtn}>Next&#8594;</button>
                </div> */}
            </div>
        )
     


    }
        News.defaultProps = {
        pageSize: 8,
        category: 'general'
    }
    News.propTypes = {
        pageSize: PropTypes.number,
        category: PropTypes.string
    }

export default News

