let left_selection = document.querySelector('.left_selection');
let right_selection = document.querySelector('.right_selection');
let rub_right = document.querySelector('.rub_right');
let usd_right = document.querySelector('.usd_right');
let eur_right = document.querySelector('.eur_right');
let gbp_right = document.querySelector('.gbp_right');
let rub_left = document.querySelector('.rub_left');
let usd_left = document.querySelector('.usd_left');
let eur_left = document.querySelector('.eur_left');
let gbp_left = document.querySelector('.gbp_left');

let left_input = document.querySelector('.left_input');
let right_input = document.querySelector('.right_input');

let displayText_left = document.querySelector('.displayText_left');
let displayText_right = document.querySelector('.displayText_right');

let left_selection_all = document.querySelectorAll('.left_selection .valuta');
let right_selection_all = document.querySelectorAll('.right_selection .valuta');

let internet = document.querySelector('.internet');

function rub_moveleave_left() {
    rub_left.style.background = 'white'
    rub_left.style.color = '#E5E5E5'
}
function usd_moveleave_left() {
    usd_left.style.background = 'white'
    usd_left.style.color = '#E5E5E5'
}
function eur_moveleave_left() {
    eur_left.style.background = 'white'
    eur_left.style.color = '#E5E5E5'
}
function gbp_moveleave_left() {
    gbp_left.style.background = 'white'
    gbp_left.style.color = '#E5E5E5'
}
function rub_mouseleave_right() {
    rub_right.style.background = 'white'
    rub_right.style.color = '#E5E5E5'
}
function usd_mouseleave_right() {
    usd_right.style.background = 'white'
    usd_right.style.color = '#E5E5E5'
}
function eur_mouseleave_right() {
    eur_right.style.background = 'white'
    eur_right.style.color = '#E5E5E5'
}
function gbp_mouseleave_right() {
    gbp_right.style.background = 'white'
    gbp_right.style.color = '#E5E5E5'
}


rub_left.addEventListener('click', () => {
    rub_left.style.background = '#833AE0'
    rub_left.style.color = 'white'
    usd_moveleave_left();
    eur_moveleave_left();
    gbp_moveleave_left();
});
usd_left.addEventListener('click', () => {
    usd_left.style.background = '#833AE0'
    usd_left.style.color = 'white'
    rub_moveleave_left();
    eur_moveleave_left();
    gbp_moveleave_left();
});
eur_left.addEventListener('click', () => {
    eur_left.style.background = '#833AE0'
    eur_left.style.color = 'white'
    rub_moveleave_left();
    usd_moveleave_left();
    gbp_moveleave_left();
});
gbp_left.addEventListener('click', () => {
    gbp_left.style.background = '#833AE0'
    gbp_left.style.color = 'white'
    rub_moveleave_left();
    usd_moveleave_left();
    eur_moveleave_left();
});


rub_right.addEventListener('click', () => {
    rub_right.style.background = '#833AE0'
    rub_right.style.color = 'white'
    usd_mouseleave_right();
    eur_mouseleave_right();
    gbp_mouseleave_right();
});
usd_right.addEventListener('click', () => {
    usd_right.style.background = '#833AE0'
    usd_right.style.color = 'white'
    rub_mouseleave_right();
    eur_mouseleave_right();
    gbp_mouseleave_right()
});
eur_right.addEventListener('click', () => {
    eur_right.style.background = '#833AE0'
    eur_right.style.color = 'white'
    rub_mouseleave_right();
    usd_mouseleave_right();
    gbp_mouseleave_right();
});
gbp_right.addEventListener('click', () => {
    gbp_right.style.background = '#833AE0'
    gbp_right.style.color = 'white'
    rub_mouseleave_right();
    usd_mouseleave_right();
    eur_mouseleave_right();
});


function number(input) {
    input.addEventListener('input', () => {
        let value = input.value.replace(',', '.');
        value = value.replace(/[^0-9.]/g, '');

        const value_part = value.split('.');
        if (value_part.length > 2) {
            value = value_part[0] + '.' + value_part.slice(1).join('');
        }
        input.value = value;
        if (value_part[1].length > 5){
            value = value_part[0] + '.' + value_part[1].slice(1, 5);
        }
        input.value = value;
    });
}

function number_input(input) {
    input.addEventListener('input', () => {
        let value = input.value
            .replace(',', '.')
            .replace(/[^0-9.]/g, '')
            .replace(/\.(?=.*\.)/g, '');

        value = value.replace(/(\.\d{5})\d+/g, '$1');

        input.value = value;
    });
}

number_input(left_input);
number_input(right_input);

// function number(input) {
//     .addEventListener('click', () => {
//         let value = input.value
//             .replace(',', '.')
//             .replace(/[^0-9.]/g, '')
//             .replace(/\.(?=.*\.)/g, '');

//         value = value.replace(/(\.\d{5})\d+/g, '$1');

//         input.value = value;
//     });
// }

// number(left_input);
// number(right_input);

let left_default = "RUB";
let right_default = "USD";  

function left_click () {
left_selection_all.forEach((elements) => {
    elements.addEventListener('click', () =>{
        left_default = elements.innerText;
        console.log(left_default);
        console.log(left_input.value);
        left_display_text ();
        right_display_text ();
        right_fun ();

        if(left_default == right_default){
            left_input.value = right_input.value
            right_input.value = left_input.value
            displayText_left.value = ('1 '+ left_default + ' = ' + '1 ' + left_default)
            displayText_right.value = ('1 '+ right_default + ' = ' + '1 ' + right_default)
        }
    })
    
})
}
left_click ();

function right_click () {
right_selection_all.forEach((elements) => {
    elements.addEventListener('click', () =>{
        right_default = elements.innerText;
        console.log(right_default);  
        console.log(right_input.value);  
        right_display_text ();
        left_display_text ();
        left_fun ();

        if(left_default == right_default){
            right_input.value = left_input.value
            left_input.value = right_input.value
        }
    })
})
}
right_click ();

function left_input_fun (){
    left_input.addEventListener('input', () => {
        left_fun ();

        if(left_default == right_default){
            right_input.value = left_input.value
        }
    })
    
}
left_input_fun ();


function right_input_fun (){
    right_input.addEventListener('input', () => {
        right_fun ();

        if(left_default == right_default){
            left_input.value = right_input.value
        }
    })
    
}
right_input_fun ();

function same_default (){
    if(left_default == right_default){
        displayText_left.value = ('1 '+ left_default + '=' + left_input.value +' '+ left_default)
        displayText_right.value = ('1 '+ right_default + '=' + right_input.value +' '+ right_default)

        left_input.addEventListener('input', () => {
            right_input.value = left_input.value
        })
        right_input.addEventListener('input', () => {
            left_input.value = right_input.value
        })
    } 
}
same_default ();


function left_display_text (){
fetch(`https://v6.exchangerate-api.com/v6/b46a81b3c1f2f33bda46509b/pair/${left_default}/${right_default}/1`)
        .then((data) => {
            return data.json();
        })
        .then((user_data) => {
            console.log(user_data.conversion_result)
            displayText_left.value = ('1 '+ left_default + '=' + user_data.conversion_result +' '+ right_default)
        })
}
left_display_text ();


function right_display_text (){
fetch(`https://v6.exchangerate-api.com/v6/b46a81b3c1f2f33bda46509b/pair/${right_default}/${left_default}/1`)
        .then((data) => {
            return data.json();
        })
        .then((user_data) => {
            console.log(user_data.conversion_result)
            displayText_right.value = ('1 '+ right_default + '=' + user_data.conversion_result +' '+ left_default)
        })
}
right_display_text ();

left_input.value = 100;

function left_fun (){
    fetch(`https://v6.exchangerate-api.com/v6/b46a81b3c1f2f33bda46509b/pair/${left_default}/${right_default}/${left_input.value}`)
                .then((data) => {
                    return data.json();
                })
                .then((user_data) => {
                    

                    console.log(user_data.conversion_result)
                    right_input.value = (user_data.conversion_result)
                    right_input.value = right_input.value.replace(/(\.\d{5})\d+/g, '$1');
                    if (left_input.value == '') {
                        right_input.value = '';
                    }
                })
}
if(left_input.value != 0){
    left_fun ();
}


function right_fun (){
    fetch(`https://v6.exchangerate-api.com/v6/b46a81b3c1f2f33bda46509b/pair/${right_default}/${left_default}/${right_input.value}`)
                .then((data) => {
                    return data.json();
                })
                .then((user_data) => {
                    

                    console.log(user_data.conversion_result)
                    left_input.value = (user_data.conversion_result)
                    left_input.value = left_input.value.replace(/(\.\d{5})\d+/g, '$1');
                    if (right_input.value == '') {
                        left_input.value = '';
                    }
                })    
}

function check_internet() {
    if (!navigator.onLine) {
        internet.style.display = 'block';
    } else {
        internet.style.display = 'none';
    }
}
check_internet();
window.addEventListener('offline', check_internet);
window.addEventListener('online', check_internet);
