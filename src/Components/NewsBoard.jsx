import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem';
const NewsBoard = ({category}) => {
   
    const[articles,setarticles]=useState([]);

     useEffect(()=>{
         let url =`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`
         console.log('Fetching from:', url);
         fetch(url)
            .then(response => {
               console.log('Response status:', response.status);
               return response.json();
            })
            .then(data => {
               console.log('API data received:', data);
               setarticles(data.articles || [])
            })
            .catch(error => console.error('Error fetching news:', error))
     },[category]);

   return (
      <div className="container">
         <h2 className='text-center my-4'> Latest <span className='badge bg-danger'>News</span></h2>
         <div className="row justify-content-center">
            {articles.length === 0 && (
               <p className="text-center">No articles available.</p>
            )}
            {articles.map((news, index) => (
               <div className="col-sm-12 col-md-6 col-lg-4 d-flex" key={index}>
                  <NewsItem title={news.title} description={news.description} src={news.urlToImage} url={news.url} />
               </div>
            ))}
         </div>
      </div>
   )
}

export default NewsBoard