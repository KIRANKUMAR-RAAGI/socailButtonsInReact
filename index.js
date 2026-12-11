const Button = props => {
  //  Write your code here.
  const {name, buttonClass} = props

  return <button className={`button ${buttonClass}`}>{name}</button>
}

const element = (
  //  Write your code here.
  <div className='bg-container'>
    <div className='social-container'>
      <h1 className='heading'>Social Buttons</h1>
      <div className='buttons-container'>
        <Button name='Like' buttonClass='likeButton' />
        <Button name='Comment' buttonClass='commentButton' />
        <Button name='Share' buttonClass='ShareButton' />
      </div>
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
