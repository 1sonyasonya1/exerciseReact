
function Greeting({ name }) {
    const hour = new Date().getHours();
    
    let text;
    let className;

    if (hour < 12) {
        text = 'Доброе утро';
        className = 'morning';
    } else if (hour < 18) {
        text = 'Добрый день';
        className = 'day';
    } else {
        text = 'Добрый вечер';
        className = 'evening';
    }

    return (
        <p className={className}>
            {text}, {name}
        </p>
    );

}

export default Greeting;