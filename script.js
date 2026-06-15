let companies = [];

function addCompany(){

    let name =
    document.getElementById("companyName").value;

    let location =
    document.getElementById("location").value;

    let pkg =
    document.getElementById("package").value;

    let company = {
        name:name,
        location:location,
        package:pkg
    };

    companies.push(company);

    displayCompanies();
}

function displayCompanies(){

    let list =
    document.getElementById("companyList");

    list.innerHTML="";

    companies.forEach(function(company){

        let li =
        document.createElement("li");

        li.innerHTML =
        company.name +
        " | " +
        company.location +
        " | " +
        company.package;

        list.appendChild(li);
    });
}