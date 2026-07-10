$(function () {

    let formFields = [];
    let selectOptions = [];

    function commonFields () {
        return `
            <div class="mb-3">
                <label class="form-label"> Label </label>
                <input type="text" name="label" class="form-control" id="fieldLabel">
            </div>

            <div class="mb-3">
                <label class="form-label"> Name </label>
                <input type="text" name="name" class="form-control" id="fieldName">
            </div>

            <div class="mb-3"> 
                <label class="form-label"> Class </label>
                <input type="text" name="class" class="form-control" id="fieldClass"> 
            </div>

            <div class="mb-3">
                <label class="form-label"> ID </label>
                <input type="text" name="id" class="form-control" id="fieldId">                 
            </div>
        `;
    }

    // Function which creates fields as per type
    function createFields(type) {
        $('#fieldConfigArea').empty();

        if (["text", "email", "password", "number"].includes(type)) {

            let fields = `
                ${commonFields()}

                <div class="mb-3">
                    <label class="form-label"> Placeholder </label>
                    <input type="text" name="placeholder" class="form-control" id="fieldPlaceholder">
                </div>

                <div class="mb-3 form-check">
                    <input type="checkbox" name="required" class="form-check-input" id="fieldRequired">
                    <label class="form-check-label">Required</label>
                </div>

                <div class="mb-3 form-check">
                    <input type="checkbox" name="readonly" class="form-check-input" id="fieldReadonly">
                    <label class="form-check-label">Read Only</label>
                </div>

                <div class="mb-3">
                    <label class="form-label"> Default Value </label>
                    <input type="text" name="value" class="form-control" id="fieldValue">
                </div>

                <div class="row">
                    <div class="col-md-6 mb-3">
                        <label class="form-label"> Min Length </label>
                        <input type="number" name="minlength" class="form-control" id="fieldMinLength">
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label"> Max Length </label>
                        <input type="number" name="maxlength" class="form-control" id="fieldMaxLength">
                    </div>
                </div>

                <div class="mb-3">
                    <label class="form-label"> Regex Pattern </label>
                    <input type="text" name="pattern" class="form-control" id="fieldPattern" placeholder="e.g., [A-Za-z]{3}">
                </div>

                <div class="mb-3">
                    <label class="form-label"> Autocomplete </label>
                    <select name="autocomplete" class="form-control" id="fieldAutocomplete">
                        <option value="on">On</option>
                        <option value="off">Off</option>
                    </select>
                </div>

                <div class="mb-3 form-check">
                    <input type="checkbox" name="disabled" class="form-check-input" id="fieldDisabled">
                    <label class="form-check-label">Disabled</label>
                </div>
            `;

            $("#fieldConfigArea").html(fields);
            $('#submit-btn').removeClass('d-none');
        }
        else if (type === "button") {

            let fields = `
                <div class="mb-3"> 
                    <label class="form-label"> Class </label>
                    <input type="text" name="class" class="form-control" id="buttonClass"> 
                </div>
                
                <div class="mb-3">
                    <label class="form-label"> ID </label>
                    <input type="text" name="id" class="form-control" id="buttonId">                 
                </div>

                <div class="mb-3">
                    <label class="form-label"> Name </label>
                    <input type="text" name="name" class="form-control" id="buttonName">
                </div>

                <div class="mb-3">
                    <label class="form-label"> Button Action Type </label>
                    <select name="buttonType" class="form-control" id="fieldButtonType">
                        <option value="submit">Submit</option>
                        <option value="button">Normal</option>
                        <option value="reset">Reset</option>
                    </select>
                </div>

                <div class="mb-3">
                    <label class="form-label"> Button Text </label>
                    <input type="text" name="value" class="form-control" id="fieldButtonText" placeholder="e.g. Submit">
                </div>


                <div class="mb-3 form-check">
                    <input type="checkbox" name="disabled" class="form-check-input" id="fieldDisabled">
                    <label class="form-check-label">Start Disabled</label>
                </div>
            `;

            $("#fieldConfigArea").html(fields);
            $('#submit-btn').removeClass('d-none');
        }
        else if (type === "textarea") {

            let fields = `

                ${commonFields()}

                <!-- Rows and Columns -->
                <div class="row">
                    <div class="col-md-6 mb-3">
                        <label class="form-label"> Rows </label>
                        <input type="number" name="rows" class="form-control" id="fieldRows" value="3" placeholder="e.g., 3">
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label"> Column </label>
                        <input type="number" name="cols" class="form-control" id="fieldCols" placeholder="e.g., 50">
                    </div>
                </div>

                <!-- Min and Max Length -->
                <div class="row">
                    <div class="col-md-6 mb-3">
                        <label class="form-label"> Min Length </label>
                        <input type="number" name="minlength" class="form-control" id="fieldMinLength">
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label"> Max Length </label>
                        <input type="number" name="maxlength" class="form-control" id="fieldMaxLength">
                    </div>
                </div>

                <!-- Default Value -->
                <div class="mb-3">
                    <label class="form-label"> Default Value </label>
                    <textarea name="value" class="form-control" id="fieldValue" rows="2" placeholder="Default text inside the box..."></textarea>
                </div>
            `;

            $("#fieldConfigArea").html(fields);
            $('#submit-btn').removeClass('d-none');
        }
        else if (type === "checkbox") {

            let fields = `

                ${commonFields()}

                <div class="mb-3">
                    <label class="form-label"> Submitted Value </label>
                    <input type="text" name="value" class="form-control" id="fieldRadioValue" placeholder="e.g., Label is Volvo so value volvo">
                </div>
            `;

            $("#fieldConfigArea").html(fields);
            $('#submit-btn').removeClass('d-none');
        }

        else if (type === "radio") {

            let fields = `

                ${commonFields()}

                <div class="mb-3">
                    <label class="form-label"> Submitted Value </label>
                    <input type="text" name="value" class="form-control" id="fieldRadioValue" placeholder="e.g., Label is Volvo so value volvo">
                </div>

                <div class="mb-3 form-check">
                    <input type="checkbox" name="checked" class="form-check-input" id="fieldRadioChecked">
                    <label class="form-check-label">Selected by Default</label>
                </div>

                <div class="mb-3 form-check">
                    <input type="checkbox" name="disabled" class="form-check-input" id="fieldDisabled">
                    <label class="form-check-label">Disabled</label>
                </div>
            `;

            $("#fieldConfigArea").html(fields);
            $('#submit-btn').removeClass('d-none');
        }

        else if (type === "select") {

            let fields = `
               
                ${commonFields()}

                <div class="mb-3">
                    <label class="form-label"> Placeholder </label>
                    <input type="text" name="placeholder" class="form-control" id="fieldPlaceholder">
                </div>

                <div class="mb-3">
                    <label class="form-label"> Option Label </label>
                    <input type="text" class="form-control" id="optionLabel">
                </div>

                <div class="mb-3">
                    <label class="form-label"> Option Value </label>
                    <input type="text" class="form-control" id="optionValue">
                </div>

                <div class="mb-3">
                    <button type="button" class="btn btn-outline-primary" id="addOptionBtn">
                        Add Option
                    </button>
                </div>

                <div class="mb-3">
                    <label class="form-label"> Added Options </label>
                    <div id="optionsList" class="border rounded p-2"></div>
                </div>
            `;

            $("#fieldConfigArea").html(fields);

            function renderOptionsList() {

                $('#optionsList').empty();

                $.each(selectOptions, function(index, option) {

                    let itemHtml = `
                        <div class="option-item border rounded p-2 mb-2 d-flex justify-content-between align-items-center">
                            <span>${option.label} - ${option.value}</span>
                        </div>
                    `;
                    $('#optionsList').append(itemHtml);
                });
            }

            $('#addOptionBtn').on('click', function () {
                
                let optionLabel = $('#optionLabel').val();
                let optionValue = $('#optionValue').val();

                if (optionLabel === "" || optionValue === "") {
                    alert("Please enter option label and option value");
                    return;
                }

                selectOptions.push({
                    label: optionLabel,
                    value: optionValue
                });

                $('#optionLabel').val('');
                $('#optionValue').val('');

                renderOptionsList();
            });

            $('#submit-btn').removeClass('d-none');

        }
    }

    // saved JSON to formm
    function renderActualField(data) {

        let isRequired = (data.required === 'on' || data.required === true) ? 'required' : '';
        let isReadonly = (data.readonly === 'on' || data.readonly === true) ? 'readonly' : '';
        let customClass = data.class ? data.class : 'form-control';
        let customId = data.id ? `id="${data.id}"` : '';

        let generatedHtml = '';

        if (["text", "email", "password", "number"].includes(data.type)) {
            generatedHtml = `
                <div class="mb-3">
                    <label class="form-label fw-bold">${data.label || 'Label'}</label>
                    <input 
                        type="${data.type}" 
                        name="${data.name || ''}" 
                        ${customId} 
                        class="${customClass}" 
                        placeholder="${data.placeholder || ''}" 
                        ${isRequired} 
                        ${isReadonly}
                    >
                </div>
            `;
        }
        else if (data.type === "button") {

            let isDisabled = (data.disabled === 'on' || data.disabled === true) ? 'disabled' : '';
            let buttonType = data.buttonType || 'button';
            let buttonText = data.value || 'Button';

            generatedHtml = `
                <div class="mb-3">
                    <button 
                        type="${buttonType}" 
                        class="btn btn-primary"
                        
                        ${isDisabled}
                    >
                        ${buttonText}
                    </button>   
                </div>
            `;
        }
        else if (data.type === "textarea") {
            // Extract values
            let textareaText = data.value || '';
            let rows = data.rows ? `rows="${data.rows}"` : 'rows="3"'; // default fallback
            let cols = data.cols ? `cols="${data.cols}"` : '';
            let minLength = data.minlength ? `minlength="${data.minlength}"` : '';
            let maxLength = data.maxlength ? `maxlength="${data.maxlength}"` : '';
            
            let isDisabled = (data.disabled === 'on' || data.disabled === true) ? 'disabled' : '';

            // Generate template
            generatedHtml = `
                <div class="mb-3">
                <label class="form-label fw-bold">${data.label || 'Label'}</label>
                    <textarea class="form-control" ${rows} ${cols} ${minLength} ${maxLength} ${isDisabled}>${textareaText}</textarea>
                </div>
            `;
        }
        else if (data.type === "checkbox") {

            let valueAttr = data.value ? `value="${data.value}"` : 'value="1"';
            let isChecked = (data.checked === 'on' || data.checked === true) ? 'checked' : '';
            let isDisabled = (data.disabled === 'on' || data.disabled === true) ? 'disabled' : '';

            // Generate layout
            generatedHtml = `
                <div class="form-check mb-3">
                <label class="form-label fw-bold">${data.label || 'Label'}</label>
                    <input type="checkbox" class="form-check-input" ${valueAttr} ${isChecked} ${isDisabled}>
                    
                </div>
            `;
        }
        else if (data.type === "radio") {

            let valueAttr = data.value ? `value="${data.value}"` : 'value="option"';
            let isChecked = (data.checked === 'on' || data.checked === true) ? 'checked' : '';
            let isDisabled = (data.disabled === 'on' || data.disabled === true) ? 'disabled' : '';

            generatedHtml = `
                <div class="form-check mb-3">
                <label class="form-label fw-bold">${data.label || 'Label'}</label>
                    <input type="radio" class="form-check-input" ${valueAttr} ${isChecked} ${isDisabled}>
                </div>
            `;
        }

        else if (data.type === "select") {

            let optionsHtml = '';

            if (data.options && data.options.length > 0) {
                data.options.forEach(function(option) {
                    optionsHtml += `
                        <option value="${option.value}">
                            ${option.label}
                        </option>
                    `;
                });
            }

            generatedHtml = `
                <div class="mb-3">
                    <label class="form-label fw-bold">${data.label || 'Select Option'}</label>
                    <select 
                        name="${data.name || ''}" 
                        ${customId}
                        class="${data.class || 'form-select'}"
                    >
                        <option value="">${data.placeholder || 'Select option'}</option>
                        ${optionsHtml}
                    </select>
                </div>
            `;
        }

        $("#fieldConfigArea").append(generatedHtml);
    }

    // Generates fields 
    $('#next-btn').on('click', function () {
        let dropDownValue = $('#formTypeSelect').val();
        createFields(dropDownValue);
    });

    $("#formBuilder").on("submit", function (event) {
        event.preventDefault();

        let rawFormData = new FormData(event.target);
        let fieldData = Object.fromEntries(rawFormData.entries());

        fieldData.type = $('#formTypeSelect').val();

        if (fieldData.type === "select") {
            fieldData.options = selectOptions;
            selectOptions = [];
        }

        formFields.push(fieldData);

        let jsonString = JSON.stringify(formFields, null, 4);
        $("#jsonOutput").text(jsonString);

        $('#fieldConfigArea').empty();
        $('#submit-btn').addClass('d-none');
    });

    // Give the form
    $("#show-btn").on("click", function () {

        if (formFields.length === 0) {
            alert("No data available. Add fields first!");
            return;
        }

        $('#fieldConfigArea').empty();

        formFields.forEach(function (field) {
            renderActualField(field);
        });

    });

});