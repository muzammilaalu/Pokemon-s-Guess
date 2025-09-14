const PokeReducer = (state, action) => {

    switch(action.type){
        case "GET_POKEMON":
            return {
                ...state,
                pokemon: action.payload
            }

        case "INCREASE_SCORE":
            return{
                ...state,
                score: state.score + 100
            }

        case "DECREASE_LIFE":
            return{
                ...state,
                chances: state.chances - 1
            }

        case "TOGGLE_VISIBILITY":
            return{
                ...state,
                visibility : state.visibility ? false : true
            }

        default:
            return state
    }

}


export default PokeReducer