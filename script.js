$(document).ready(function () {

    $("body").keyup(function (e) {

        if (e.keyCode == 13) {
            calculateResult();
        }

    });

});

function addNum(num) {

    let combineentry = $("#display").val() + num;
    $("#display").val(combineentry);

}

function deleteAll() {

    $("#display").val("");

}

function backspacefun() {

    let data = $("#display").val();
    $("#display").val(data.slice(0, -1));

}

function calculateResult() {

    let ans = eval($("#display").val());
    $("#display").val(ans);

}