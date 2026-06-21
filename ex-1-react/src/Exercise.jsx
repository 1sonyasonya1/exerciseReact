
function AccessMessege({ age }) {
    const isAllowed = age >= 18;

    return (
        <p style={{color: isAllowed ? 'green' : 'red'}}>
            {isAllowed ? 'Добро пожаловать!' : 'Доступ запрещён'}
        </p>
    )
}

export default AccessMessege;