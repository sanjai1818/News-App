import React from 'react'

const NewsItem = ({title,description,src,url}) => {
  // safe fallbacks to avoid runtime errors when props are missing/null
  const safeTitle = title ? title.slice(0, 50) : 'No title available';
  const safeDescription = description ? description.slice(0, 90) : 'Stay informed with the latest breaking news, trending stories, and in-depth analysis from around the world.';
  const imageSrc = src || 'https://via.placeholder.com/360x200?text=No+Image';

  return (
    <div className="card bg-dark text-light mb-3 d-inline-block my-3 mx-3 px-2 py-2" >
      <div style={{ maxWidth: "360px", width: '100%' }}>
        <img
          src={imageSrc}
          style={{ height: '200px', width: '100%', objectFit: 'cover' }}
          className="card-img-top"
          alt={safeTitle}
          loading="lazy"
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://via.placeholder.com/360x200?text=No+Image'; }}
        />
        <div className="card-body">
          <h5 className="card-title">{safeTitle}</h5>
          <p className="card-text">{safeDescription}</p>
          <a href={url || '#'} target="_blank" rel="noreferrer" className="btn btn-primary">Read More</a>
        </div>
      </div>
    </div>
  )
}

export default NewsItem