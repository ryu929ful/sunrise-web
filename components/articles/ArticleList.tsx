import fetchArticleList from '@/lib/api/fetchArticleList'
import React from 'react'

const ArticleList = async () => {
        const articles = await fetchArticleList()
  return (
        <main>
        {
            articles.map((item) => (
                                <article key={item.id}>
                    <h2>{item.title}</h2>
                    <p>{item.description}</p>
                    <p>
                        {item.categories.map(category => category.name).join(", ")}
                    </p>
                    {item.thumbnail && (
                        <img
                            src={item.thumbnail.url}
                            alt={item.title}
                        />
                    )}
                </article>
            ))
        }

    </main>
  )
}

export default ArticleList