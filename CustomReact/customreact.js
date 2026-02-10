function customRender(reactelement,container){
    const Domelement = document.createElement
    (reactelement.type)
    Domelement.innerHTML = reactelement.children
    Domelement.setAttribute('href' , reactelement.props.href)
    Domelement.setAttribute('href' , reactelement.props.target)
    container.append(Domelement)
}

const reactelement = {
    type : 'a',
    props : {
        href: 'https://google.com',
        target : '_blank'
    },
    children : 'click me'
}

const maincontainer = document.querySelector('#root')
customRender(reactelement,maincontainer)