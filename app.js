console.log('Halo DUNIAAAA')


<h1>Array MultiDimensi</h1><hr>
<div id="motor_brand"></div>
<div id="motor_yamaha"></div>
<div id="motor_honda"></div>
<div id="motor_kawasaki"></div>

<br>

<table border="1">
    <thead>
        <tr id="kolom_brand">
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>
                <ol id="kolom_yamaha"></ol>
            </td>

            <td>
                <ol id="kolom_honda"></ol>
            </td>
            <td>
                <ol id="kolom_kawasaki"></ol>
            </td>
        </tr>
    </tbody>
</table>


<script>

// array 1D
var motor = ['yamaha', 'honda', 'kawasaki']
//console.log(motor[0]);

//kirim ke html
for (var i = 0; i < motor.length; i++) {
    var motorBrand = document.getElementById('kolom_brand')
    var namaBrand = `<th> ${motor[i]} </th>`
    motorBrand.innerHTML += namaBrand


    
    
}

console.log('===================');

//array 2D
var spdmotor = 
[   // 0, 1, 2
    ['nmax', 'aerox', 'mio'], // index ke 0 : yamaha
    ['beat', 'vario', 'CBR'], // index ke 1 : honda
    ['ninja', 'klx', 'zx'] // index ke 2 : kawasaki
]

    //melihat semua isi array
    console.log(spdmotor);
    // mengakses value satuan
    console.log(spdmotor[1][0]);
    console.log(spdmotor[0][0]);

    for (var i = 0; i < spdmotor[0].length; i++) {
        console.log(spdmotor[0][i]);
        var motorYamaha = document.getElementById('kolom_yamaha')
        var produkYamaha = `<li>${spdmotor[0][i]} </li>`
        motorYamaha.innerHTML += produkYamaha
       
    }

    for (var i = 0; i < spdmotor[0].length; i++) {
        console.log(spdmotor[0][i]);
        var motorHonda = document.getElementById('kolom_honda')
        var produkHonda = `<li>${spdmotor[1][i]} </li>`
        motorHonda.innerHTML += produkHonda
       
    }

    for (var i = 0; i < spdmotor[0].length; i++) {
        console.log(spdmotor[0][i]);
        var motorKawasaki = document.getElementById('kolom_kawasaki')
        var produkKawasaki = `<li>${spdmotor[2][i]} </li>`
        motorKawasaki.innerHTML += produkKawasaki
       
    }




</script>