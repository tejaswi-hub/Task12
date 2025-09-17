import employees from '../employees.json'; // import JSON file

const initialState = {
  employees: employees
};

function employeeReducer(state = initialState, action) {
  switch (action.type) {
    default:
      return state;
  }
}

export default employeeReducer;
