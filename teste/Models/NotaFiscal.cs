namespace teste.Models
{
    public class NotaFiscal
    {
        public string NumeroNota { get; set; }
        public string NomeCliente { get; set; }
        public decimal Valor { get; set; }
        public DateTime DataEmissao { get; set; }
        public DateTime DataCadastro { get; private set; } = DateTime.UtcNow;

        public (bool isValid, string erroMessage) Validar()
        { 
            if (string.IsNullOrEmpty(NomeCliente))
                return (false, "Nome cliente deve ser preenchido.");

            if(Valor <= 0)
                return (false, "Valor deve ser maior que zero.");

            if(DataEmissao > DateTime.UtcNow || DataEmissao == default)
                return (false, "Data de emissão não pode ser maior que a data atual.");

            return (true, string.Empty);
        }
    }
}
