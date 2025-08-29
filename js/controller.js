import * as model from './model.js';
import * as view from './view.js';


// Functions
function insertTestData () {
	const randomData = model.getTestData();
    view.renderTestData(randomData);
}

function displayMonth() {
    const date = model.getDate();
    view.renderDate(date.month, date.year)
}

// Actions
displayMonth()
insertTestData();
const budgetSummary = model.calcBudget();
view.renderBudget(budgetSummary);

// Добавление
view.elements.form.addEventListener('submit', function(e){
	e.preventDefault();

    const checkResult = view.checkEmptyFields();
    if(checkResult === false){ //добавляем эту проверку и return в checkEmptyFields(), чтобы  текущ функция не продолжала свою работу при незаполнен полях      
        return;
    }

    const formData = view.getFormData();
    const record = model.createRecord(formData);
    
    view.renderRecord(record);

    view.renderBudget(model.calcBudget());
    view.clearForm();
    insertTestData();
})

// Удаление
document.body.addEventListener('click', function (e) {

    // Кнопка удалить
    if (e.target.closest('button.item__remove')) {
		
        const id = view.removeRecord(e);
        model.deleteRecord(id);
		view.renderBudget(model.calcBudget());
	}

})