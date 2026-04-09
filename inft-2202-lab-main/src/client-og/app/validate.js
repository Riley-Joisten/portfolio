export function validateProductForm(form) {
    let isValid = true;

    // Validate name
    if (!form.name.value.trim()) {
        showError(form.name, "Name is required");
        isValid = false;
    } else {
        hideError(form.name);
    }

    // Validate cost
    const cost = parseFloat(form.cost.value);
    if (isNaN(cost) || cost <= 0) {
        showError(form.cost, "Cost must be a positive number");
        isValid = false;
    } else {
        hideError(form.cost);
    }

    // Validate stock
    const stock = parseInt(form.stock.value, 10);
    if (isNaN(stock) || stock < 0) {
        showError(form.stock, "Stock must be a non-negative integer");
        isValid = false;
    } else {
        hideError(form.stock);
    }

    // Validate description
    if (!form.description.value.trim()) {
        showError(form.description, "Description is required");
        isValid = false;
    } else {
        hideError(form.description);
    }

    return isValid;
}

function showError(input, message) {
    const errorElement = input.nextElementSibling;
    errorElement.textContent = message;
    errorElement.classList.remove("d-none");
}

function hideError(input) {
    const errorElement = input.nextElementSibling;
    errorElement.classList.add("d-none");
}
