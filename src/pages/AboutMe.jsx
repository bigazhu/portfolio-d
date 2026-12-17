const recommendations = [
  {
    category: 'Best Food',
    place: 'Senor Sisig',
    review: 'My favorite place to eat in Oakland. I enjoy their sisig fries with their jalapeno diced pieces on top',
    map: '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d428840.9135823045!2d-123.02954689162077!3d37.784367768940605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808f812aa1455517%3A0x780f43d1feff7a66!2sSe%C3%B1or%20Sisig%20(Oakland)!5e1!3m2!1sen!2sus!4v1797478406394!5m2!1sen!2sus" width="400" height="300" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
  },
  {
    category: 'Quick Snacks',
    place: 'Tea-4-U',
    review: 'Where I go for boba and snacks. I like their popcorn chicken and milk teas.',
    map: '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3349.560347449684!2d-122.2748038172722!3d37.80111428725502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808f80b5cb8a0735%3A0x4911b65a12bcbde6!2sT4%20Oakland!5e1!3m2!1sen!2sus!4v1797478310034!5m2!1sen!2sus" width="400" height="300" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
  },
  {
    category: 'Best Trail / View Watching',
    place: 'Mount Tamalpais',
    review: 'My favorite trail in the Bay Area. I enjoy the views of the bay area and the amazing sunset that is always there.',
    map: '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26764.55008136852!2d-122.64889814469753!3d37.88904720000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808591bc9e34b755%3A0xcc4081dbe84ccbad!2sMount%20Tamalpais%20State%20Park!5e1!3m2!1sen!2sus!4v1797479047017!5m2!1sen!2sus" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>'
  },
]

function getMapUrl(map) {
  const match = map.match(/src="([^"]+)"/)
  return match ? match[1] : map
}

function About() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-indigo-600 dark:text-indigo-300 mb-6">About Me</h2>

      <div className="flex flex-col md:flex-row items-center gap-8 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <img src="images/me.jpg" alt="Andy Zhu" className="w-40 h-40 rounded-full object-cover" />
        <p className="text-gray-600 dark:text-gray-300 text-lg">
          I'm Andy Zhu, a senior at Oakland Technical High School. I'm a help desk intern at SOM
          (Skidmore, Owings &amp; Merrill), where I set up workstations, re-image laptops, and manage
          support tickets. I speak English, Cantonese, and Mandarin, and I plan to major in
          accounting in college.
        </p>
      </div>

      <h3 className="text-2xl font-bold text-indigo-600 dark:text-indigo-300 mt-10 mb-4">My Interests</h3>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h4 className="text-xl font-bold">Hobbies</h4>
          <p className="text-gray-600 dark:text-gray-300 mt-2">I like to go hiking, working out, and getting lunch with friends.</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h4 className="text-xl font-bold">Education</h4>
          <p className="text-gray-600 dark:text-gray-300 mt-2">I am a current senior at Oakland Technical High School.</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h4 className="text-xl font-bold">Experience</h4>
          <p className="text-gray-600 dark:text-gray-300 mt-2">I am a current help desk intern at SOM (Skidmore, Owings &amp; Merrill).</p>
        </div>
      </div>

      <h3 className="text-2xl font-bold text-indigo-600 dark:text-indigo-300 mt-10 mb-4">My Oakland / Bay Area Recommendations</h3>
      <div className="grid md:grid-cols-3 gap-6">
        {recommendations.map(rec => (
          <div key={rec.category} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border-t-4 border-indigo-600 flex flex-col">
            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-300 uppercase">{rec.category}</p>
            <h4 className="text-xl font-bold mt-1">{rec.place}</h4>
            <p className="text-gray-600 dark:text-gray-300 mt-2">{rec.review}</p>
            {rec.map && (
              <div className="mt-auto pt-4">
                <iframe
                  src={getMapUrl(rec.map)}
                  title={rec.place + ' map'}
                  className="w-full h-48 rounded border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default About
