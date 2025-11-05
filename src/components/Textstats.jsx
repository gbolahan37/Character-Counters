import './textstats.css'

function Card({type, bgColor}) {
  return (
    <div className={`card ${bgColor}`}>
        <h3>00</h3>
        <span>{type}</span>
    </div>
  )
}

function Textstats() {
  return (
    <>
    <div className="stats">
      <Card type="Total Character" bgColor="purple" />
      <Card type="Word Count" bgColor="yellow" />
      <Card type="Sentance Count" bgColor="peach" />
    </div>
    <div className="letter-density">
      <h3 class="section-title">Letter Density</h3>
      <p class="density-info">No characters found. Start typing to see letter density.</p>
    </div>
    </>
  )
}

export default Textstats