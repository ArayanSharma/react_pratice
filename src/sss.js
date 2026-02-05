function Goals() {
    return (<div>Goals Component</div>);
}

function Madgoal() {
    return (<div>Madgoal Component</div>);
}

function Gol(props) {
    const a = props.a;
    if(a){
        return <Goals />;
    }
    return <Madgoal />;
}
export default Gol;