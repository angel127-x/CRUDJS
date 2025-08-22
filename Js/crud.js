const API_URL = "https://6839215a6561b8d882af2603.mockapi.io/api/prueba/";

$(document).ready(() => {
  getAll();
});

let limpiar = () => {
  $(".control-form").map((input) => input.empty);
};

let getAll = () => {
  $.ajax({
    url: API_URL + "/Producto",
    type: "GET",
    dataType: "JSON",
    success: (result) => {
      console.log(result);
      $("#tbody").empty();
      if (result != null) {
        for (const registro of result) {
          let tbody = `
                        <tr>
                        <td><button data-id="${registro.id}" class="btn btn-warning editar">Editar</button></td>
                        <td>${registro.nombre}</td>
                        <td>$${registro.precio}</td>
                        <td>${registro.stock}</td>
                        <td><button data-id="${registro.id}" class="btn btn-danger eliminar">Eliminar</button></td>
                        </tr>
                    `;
          $("#tbody").append(tbody);
        }
      }
    },
    error: (xhr) => {
      console.log(xhr);
    },
  });
};

let Add = (producto) => {
  $.ajax({
    url: API_URL + "/Producto",
    type: "POST",
    dataType: "JSON",
    data: JSON.stringify(producto),
    success: (_result) => {
      alert("Se agrego correctamente");
      getAll();
    },
    error: (xhr) => {
      console.log(xhr);
    },
  });
};

$("#form").submit((e) => {
  e.preventDefault();

  let formData = new FormData(e.target);
  let formObject = Object.fromEntries(formData.entries());
  //   let formObject = {
  //     nombre: formData.get("nombre"),
  //     precio: parseFloat(formData.get("precio")),
  //     stock: parseInt(formData.get("stock")),
  //   };
  console.log(formData.get("idProducto"));
  let idProducto = formData.get("idProducto");
  //   let producto = JSON.stringify(formObject);
  console.log("id", idProducto);

  if (formData.get("idProducto") == "") {
    Add(formObject);
  } else {
    Actualizar(formObject, idProducto);
  }
});

let eliminar = (idProducto) => {
  $.ajax({
    url: API_URL + "/Producto/" + idProducto,
    type: "DELETE",
    dataType: "JSON",
    success: () => {
      alert("Se elimino correctamente");
      getAll();
    },
    error: (xhr) => {
      console.log(xhr);
    },
  });
};

$(document).on("click", ".eliminar", function () {
  let id = $(this).data("id");
  console.log(id);
  eliminar(id);
});

let BuscarPorId = (idProducto) => {
  $.ajax({
    url: API_URL + "/Producto/" + idProducto,
    type: "GET",
    dataType: "JSON",
    success: (result) => {
      $("#idProducto").val(result.id);
      $("#nombre").val(result.nombre);
      $("#precio").val(result.precio);
      $("#stock").val(result.stock);
    },
  });
};

$(document).on("click", ".editar", function () {
  let id = $(this).data("id");
  console.log(id);
  BuscarPorId(id);
});

let Actualizar = (producto, idProdcuto) => {
  $.ajax({
    url: API_URL + "/Producto/" + idProdcuto,
    type: "PUT",
    dataType: "JSON",
    data: JSON.stringify(producto),
    success: (_result) => {
      alert("Se actualizo correctamente");
      getAll();
    },
    error: (xhr) => {
      console.log(xhr);
    },
  });
};
