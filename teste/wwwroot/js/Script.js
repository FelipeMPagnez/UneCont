$(document).ready(function () {
    window.API_BASE = window.location.origin;

    carregarNotas();

    $('#notaForm').on('submit', function (e) {
        e.preventDefault();
        cadastrarNota();
    });

    $('#filtroCliente').on('input', function () {
        filtrarNotas($(this).val());
    });
});

function cadastrarNota() {
    const cliente = $('#nomeCliente').val();
    const valor = parseFloat($('#valor').val());
    const dataEmissao = $('#dataEmissao').val();

    if (!cliente)
        return alert('Por favor, informe o nome do cliente.');

    if (valor <= 0)
        return alert('O valor da nota deve ser maior que zero.');

    if (new Date(dataEmissao) > new Date())
        return alert('A data de emissão não pode ser no futuro.');

    const novaNota = {
        nomeCliente: cliente,
        valor: valor,
        dataEmissao: dataEmissao
    }

    $.ajax({
        url: `${window.API_BASE}/api/Notas`,
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(novaNota),
        success: function () {
            alert('Nota cadastrada com sucesso!');
            $('#notaForm')[0].reset();
            carregarNotas();
        },
        Error: function () {
            alert('Erro ao cadastrar a nota.');
        }
    });
};

function carregarNotas() {
    $.ajax({
        url: `${window.API_BASE}/api/Notas`,
        method: 'GET',
        success: function (data) {
            exibirNotas(data);
        },
        error: function () {
            alert('Erro ao consultar as notas.');
        }
    });
};

function filtrarNotas(nomeCliente) {
    $.ajax({
        url: `${window.API_BASE}/api/Notas/filtrar?nomeCliente=${nomeCliente}`,
        method: 'GET',
        success: function (data) {
            exibirNotas(data);
        },
        error: function () {
            alert('Erro ao filtrar as notas.');
        }
    });
};

$('#ordenarPorValor').on('click', function () {
    $.ajax({
        url: `${window.API_BASE}/api/Notas/ordenar`,
        method: 'GET',
        success: function (data) {
            exibirNotas(data);
        },
        error: function () {
            alert('Erro ao ordenar as notas.');
        }
    });
});

function exibirNotas(notas) {
    const tabelaNotas = $('#tabelaNotas');
    tabelaNotas.empty();

    if (notas.length === 0) {
        tabelaNotas.append('<tr><td colspan="5" class="text-center">Nenhuma nota encontrada.</td></tr>');
        return;
    }

    notas.forEach(nota => {
        const row = `<tr>
            <td>${nota.numeroNota}</td>
            <td>${nota.nomeCliente}</td>
            <td>R$ ${nota.valor.toFixed(2)}</td>
            <td>${new Date(nota.dataEmissao).toLocaleDateString()}</td>
            <td>${new Date(nota.dataCadastro).toLocaleDateString()}, ${new Date(nota.dataCadastro).toLocaleTimeString() }</td>
        </tr>`;
        tabelaNotas.append(row);
    });
};