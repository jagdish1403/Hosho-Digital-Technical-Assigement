const roleDropdown = document.getElementById('userRole');


const salesRepView = document.getElementById('view-sales-rep');
const salesManagerView = document.getElementById('view-sales-manager');
const accountManagerView = document.getElementById('view-account-manager');
const analyticsHeavyView = document.getElementById('view-analytics-heavy');
const dynamicTitle = document.getElementById('dynamic-role-title');


function hideAllViews() {
    const views = document.querySelectorAll('.role-view');
    views.forEach(view => {
        view.classList.remove('active-view');
    });
}


roleDropdown.addEventListener('change', function(event) {
    const selectedRole = event.target.value;
    
    hideAllViews(); 

    
    if(selectedRole === 'sales-rep') {
        salesRepView.classList.add('active-view');
    } 
    else if(selectedRole === 'sales-manager') {
        salesManagerView.classList.add('active-view');
    } 
    else if(selectedRole === 'account-manager') {
        accountManagerView.classList.add('active-view');
    }
    
    else {
        analyticsHeavyView.classList.add('active-view');
        
        
        if(selectedRole === 'marketing') {
            dynamicTitle.innerText = "Marketing Team - ROI Tracker";
        } else if (selectedRole === 'product') {
            dynamicTitle.innerText = "Product Manager - Feature Roadmap";
        } else if (selectedRole === 'executive') {
            dynamicTitle.innerText = "Executive Leadership - Revenue Forecast";
        }
    }
});