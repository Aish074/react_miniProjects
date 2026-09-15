//how react represents a UI element internally

function customRender(reactElement, container) {
  const domElement = document.createElement(reactElement.type)
  domElement.innerHTML = reactElement.children
  /* domElement.setAttribute('href',reactElement.props.href)
  domElement.setAttribute('target', reactElement.props.target) */
  
  for(const prop in reactElement.props) {
    if(prop === 'children') continue;
    domElement.setAttribute(prop, reactElement.props[prop])
  }
  container.appendChild(domElement)
}

//how react converts it into a tree
const reactElement = {
   type: 'a',
   props: {
    href: 'https://google.com',
    target: '_blank'
   },
   children: 'click me to visit google'
} 

const container = document.querySelector('#root')

customRender(reactElement, container)
