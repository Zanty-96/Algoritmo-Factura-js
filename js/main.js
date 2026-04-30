function buscar(){ 
    rs = document.getElementById("rs").value 
    nfac = document.getElementById("nfac").value 
    fecha = document.getElementById("fecha").value 
    id = document.getElementById("id").value
    nom = document.getElementById("nom").value 
    dir = document.getElementById("dir").value 
    tel = document.getElementById("tel").value
    vu = document.getElementById("vu").value 
    cant = document.getElementById("cant").value
    prod = document.getElementById("prod").value 
    subtotal = vu * cant
    iva = subtotal * 0.19
    total = subtotal + iva 

    alert("razon social: " + rs +
        "\n # Factura: " + nfac + " fecha: " + fecha +
        "\n ********************************************" +
        "\n *********** Datos del cliente **************" + 
        "\n ********************************************" +
        "\n identificacion: " + id +
        "\n cliente: " + nom +
        "\n direccion: " + dir +
        "\n telefono: " + tel +
        "\n ********************************************" +
        "\n *********** Datos del producto *************" +
        "\n ********************************************" +
        "\n producto: " + prod +
        "\n cantidad: " + cant +
        "\n valor unitario: $" + vu +
        "\n iva: $" + iva + 
        "\n subtotal: $" + subtotal +
        "\n ********************************************" +
        "\n total: $" + total + " pesos" +
        "\n ********************************************") 
 }