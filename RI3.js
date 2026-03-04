class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd;
        this.numero = numero;
    }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado;
        this.cidade = cidade;
        this.rua = rua;
        this.numero = numero;
    }

    obterEndereco() {
        return `Estado: ${this.estado} cidade: ${this.cidade} rua: ${this.rua} numero: ${this.numero}`;
    }

    get upperestado() { return this.estado.toUpperCase(); }
    get uppercidade() { return this.cidade.toUpperCase(); }
    get upperrua() { return this.rua.toUpperCase(); }
    
    get lowerestado() { return this.estado.toLowerCase(); }
    get lowercidade() { return this.cidade.toLowerCase(); }
    get lowerrua() { return this.rua.toLowerCase(); }
}

class Cliente {
    #cpf;
    constructor(nome, cpf, endereco) {
        this.nome = nome;
        this.#cpf = cpf;
        this.endereco = endereco;
        this.telefones = new Set();
    }

    get cpf() { return this.#cpf; }
    get uppernome() { return this.nome.toUpperCase(); }
    get lowernome() { return this.nome.toLowerCase(); }
}

class Empresa {
    #cnpj;
    constructor(nome, nomeFantasia, cnpj, endereco) {
        this.nome = nome;
        this.nomeFantasia = nomeFantasia;
        this.#cnpj = cnpj;
        this.endereco = endereco;
        this.Clientes = new Set();
        this.telefones = new Set();
    }

    get getcnpj() { return this.#cnpj; }
    get uppernome() { return this.nome.toUpperCase(); }
    get lowernome() { return this.nome.toLowerCase(); }
    get uppernomeFantasia() { return this.nomeFantasia.toUpperCase(); }
    get lowernomeFantasia() { return this.nomeFantasia.toLowerCase(); }

    detalhe() {
        let msg = `Razão Social: ${this.nome}\nNome fantasia: ${this.nomeFantasia}\n-------------------------------\n`;
        for (const cliente of this.Clientes) {
            msg += `Nome: ${cliente.nome}\n`;
            msg += cliente.endereco.obterEndereco() + '\n';
            for (const tel of cliente.telefones) {
                msg += `ddd: ${tel.ddd} numero: ${tel.numero}\n`;
            }
            msg += '\n';
        }
        return msg;
    }
}

let endereco1 = new Endereco('São Paulo', 'São José dos Campos', 'Rua Vilaça', 486)
let telefone1 = new Telefone('12', '99888-7777')
let telefone2 = new Telefone('12', '99666-0001')
let empresa1 = new Empresa('Tesserato Empreendimentos Ltda', 'Tesserato artigos esotéricos', '89.529.325/0001-70', endereco1)
empresa1.telefones.add(telefone1)
empresa1.telefones.add(telefone2)

// Telefones fictícios gerados com IA pra agilidade

let telefoneCliente1_1 = new Telefone('11', '99999-1234') // São Paulo - SP
let telefoneCliente1_2 = new Telefone('31', '98888-5678') // Minas Gerais - MG
let telefoneCliente2_1 = new Telefone('71', '97777-9012') // Bahia - BA
let telefoneCliente2_2 = new Telefone('92', '96666-3456') // Amazonas - AM
let telefoneCliente3_1 = new Telefone('51', '95555-7890') // Rio Grande do Sul - RS
let telefoneCliente3_2 = new Telefone('11', '94444-2109') // São Paulo - SP
let telefoneCliente4_1 = new Telefone('31', '93333-6543') // Minas Gerais - MG
let telefoneCliente4_2 = new Telefone('71', '92222-9876') // Bahia - BA
let telefoneCliente5_1 = new Telefone('92', '91111-5432') // Amazonas - AM
let telefoneCliente5_2 = new Telefone('51', '90000-8765') // Rio Grande do Sul - RS

// Endereços gerados com IA pra agilidade

let enderecoCliente1 = new Endereco('São Paulo', 'Pinheiros', 'Rua Teodoro Sampaio', '1355') // São Paulo - SP
let enderecoCliente2 = new Endereco('Belo Horizonte', 'Savassi', 'Rua Pernambuco', '125') // Belo Horizonte - MG
let enderecoCliente3 = new Endereco('Salvador', 'Rio Vermelho', 'Rua da Paciência', '258') // Salvador - BA
let enderecoCliente4 = new Endereco('Manaus', 'Centro', 'Avenida Eduardo Ribeiro', '520') // Manaus - AM
let enderecoCliente5 = new Endereco('Porto Alegre', 'Moinhos de Vento', 'Rua Olavo Barreto Viana', '510') // Porto Alegre - RS

// Criando cinco clientes

let cliente1 = new Cliente('Ana Clara de Souza', '589.263.280-66', enderecoCliente1)
let cliente2 = new Cliente('João Pedro da Silva', '372.024.240-45', enderecoCliente2)
let cliente3 = new Cliente('Maria Eduarda Santos', '885.443.870-71', enderecoCliente3)
let cliente4 = new Cliente('Carlos Henrique Oliveira', '431.506.160-34', enderecoCliente4)
let cliente5 = new Cliente('Isabela Lima Fernandes', '183.085.000-80', enderecoCliente5)

cliente1.telefones.add(telefoneCliente1_1)
cliente1.telefones.add(telefoneCliente1_2)
cliente2.telefones.add(telefoneCliente2_1)
cliente2.telefones.add(telefoneCliente2_2)
cliente3.telefones.add(telefoneCliente3_1)
cliente3.telefones.add(telefoneCliente3_2)
cliente4.telefones.add(telefoneCliente4_1)
cliente4.telefones.add(telefoneCliente4_2)
cliente5.telefones.add(telefoneCliente5_1)
cliente5.telefones.add(telefoneCliente5_2)

empresa1.Clientes.add(cliente1)
empresa1.Clientes.add(cliente2)
empresa1.Clientes.add(cliente3)
empresa1.Clientes.add(cliente4)
empresa1.Clientes.add(cliente5)

// console.log(empresa1.endereco.obterEndereco())

console.log(empresa1.detalhe())

