import React from 'react'

const page = () => {
  return (
    <div><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/zeenat5.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “From Karachi's labs to Lahore's tech scene,
A new generation of minds is keen.
They code with purpose, a brilliant breed,
Tackling local challenges with AI's seed.

In agriculture, health, and finance spheres,
They're building solutions for coming years.
With talent vast and vision clear and bright,
Pakistani experts are rising in the light”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        Zeenat
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff OpenAI, PAIB 
        Bhowana
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page