import React from 'react'
import BlogDetails from './BlogDetails'

export default async function page({params}:{params: {id: string}}) {

    const {id} = await params
  return (
    <div>
        <BlogDetails id={id}/>
    </div>
  )
}
