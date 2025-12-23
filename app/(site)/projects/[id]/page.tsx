import React from 'react'
import ProjectDetails from './ProjectDetails'

export default async function page({params}:{params: {id: string}}) {

    const {id} = await params
  return (
    <div>
        <ProjectDetails id={id}/>
    </div>
  )
}
