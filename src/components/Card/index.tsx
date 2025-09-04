import './Card.css'

type CardProps = {
    children?: React.ReactNode
}

const Card = ({children}: CardProps) => {
    return <div className="card">{children ||
         "Nenhum conteúdo disponivel"}</div>
}

export default Card;