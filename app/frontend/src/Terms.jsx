// app/frontend/src/Terms.jsx

import React from 'react';

const Terms = () => {
    return (
        <div className="container mx-auto p-8">
            <h1 className="text-4xl font-bold mb-8 text-indigo-700 border-b-2 pb-2">
                Termos e Condições Gerais de Uso
            </h1>

            <div className="bg-white p-6 rounded-xl shadow-lg text-gray-700">
                <p className="mb-6 font-semibold">
                    Estes Termos e Condições Gerais de uso do site são aplicáveis a todas as compras de Produtos realizadas pelos clientes no site da Soft Informática.
                </p>

                {/* Seção 1: Aceitação */}
                <h2 className="text-2xl font-bold mt-6 mb-3 text-gray-800 border-b pb-1">1. Aceitação dos Termos</h2>
                <p className="mb-4">
                    Para realizar um pedido de compra, o cliente precisa aceitar os presentes Termos e Condições de Uso do Site, caso contrário a finalização do pedido não será possível. Assim, qualquer compra feita no site da Soft Informática presume a ciência do cliente sobre o teor do presente termo.
                </p>
                <p className="mb-4">
                    A Soft Informática reserva-se no direito de modificar o presente documento a qualquer momento, sem prévio aviso, respeitados os pedidos já confirmados e finalizados antes da alteração.
                </p>

                {/* Seção 2: Definições */}
                <h2 className="text-2xl font-bold mt-6 mb-3 text-gray-800 border-b pb-1">2. Definições Principais</h2>
                <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                    <li>**"Cliente"**: pessoa física ou jurídica que compra produto(s) como destinatário final no site da Soft Informática.</li>
                    <li>**“Soft Informática”**: pessoa jurídica de direito privado [Soft Informática], com sede na [Av. Dr. Vítor do Amaral - Centro, Araucária - PR, 83702-040].</li>
                    <li>**“Pedido"**: documento pelo qual a Soft Informática aceita um pedido de Produto feito pelo cliente, enviado no e-mail cadastrado após a conclusão da compra.</li>
                    <li>**"Preço"**: preço indicado no Pedido.</li>
                    <li>**"Produto"**: bem descrito no Pedido.</li>
                </ul>

                {/* Seção 3: Pedidos e Cancelamento */}
                <h2 className="text-2xl font-bold mt-6 mb-3 text-gray-800 border-b pb-1">3. Pedidos e Cancelamento</h2>
                <p className="mb-2">
                    Os pedidos serão aceitos apenas através do site e só serão vinculantes depois de aceitos pela empresa, mediante a emissão do número do pedido.
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-4">
                    <li>A Soft Informática pode cancelar pedidos por meios ilegais, maliciosos, uso de bots ou scripts.</li>
                    <li>Pedidos com erro claro de lançamento (qualidade, preço) não serão vinculantes, obrigando a Soft Informática a devolver o valor pago.</li>
                </ul>
                <p className="mb-4">
                    O cliente deve verificar os dados no Pedido (enviado por e-mail, podendo cair no spam) e informar imediatamente qualquer erro. Ao efetuar o pagamento, o cliente concorda com o Pedido.
                </p>
                
                {/* Seção 4: Prazos e Envio */}
                <h2 className="text-2xl font-bold mt-6 mb-3 text-gray-800 border-b pb-1">4. Prazos, Confirmação e Envio</h2>
                <p className="mb-2">
                    O prazo para confirmação do pagamento é de **até 2 dias úteis**.
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-4">
                    <li>**Postagem (sem montagem):** Até 5 (cinco) dias úteis seguinte à confirmação.</li>
                    <li>**Máquinas Montadas:** Montagem em até 5 (cinco) dias úteis, e postagem no próximo dia útil.</li>
                    <li>**Atenção:** Estes prazos podem sofrer alterações em épocas de maior demanda (Black Friday, Natal, etc.).</li>
                </ul>
                <p className="mb-4">
                    Caso o pagamento não seja confirmado em 3 dias (prazo que pode ser menor em promoções), o pedido será cancelado sem prévio aviso.
                </p>
                
                {/* Seção 5: Oferta, Preço e Pagamento */}
                <h2 className="text-2xl font-bold mt-6 mb-3 text-gray-800 border-b pb-1">5. Oferta, Preço e Pagamento</h2>
                <p className="mb-2">
                    As ofertas são válidas durante o prazo indicado ou enquanto durarem os estoques, sendo o preço constante no site [ENDEREÇO DO SITE] considerado o valor atual do produto.
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-4">
                    <li>**Descontos:** O desconto para cartão de crédito é válido em pagamento com um único cartão. Descontos via PIX são exclusivos para esta modalidade.</li>
                    <li>**Erros:** Em caso de erro de digitação no valor ou especificação, a Soft Informática se reserva no direito de corrigir e cancelar o pedido, realizando a devolução do valor.</li>
                    <li>**Máquinas Montadas:** A Soft Informática reserva-se no direito de utilizar componentes de marcas escolhidas pela empresa, sem prejuízo da garantia, desde que atendam às configurações anunciadas.</li>
                </ul>

                {/* Seção 6: Transporte e Entrega */}
                <h2 className="text-2xl font-bold mt-6 mb-3 text-gray-800 border-b pb-1">6. Transporte e Entrega</h2>
                <p className="mb-4">
                    A entrega será realizada no prazo e local indicados no Pedido, por meio de **Correios** (Sedex, PAC) ou **Transportadora**, conforme a escolha do cliente. O prazo total é a soma do tempo de envio, confirmação de pagamento, montagem e postagem.
                </p>
                <p className="mb-2 font-semibold">
                    Restrições de Entrega:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-4">
                    <li>O cliente é responsável por verificar restrições de entrega no CEP (avisado durante a compra) e pode ter que retirar o pedido em local indicado.</li>
                    <li>A Soft Informática não é responsável pela falta de entrega por motivos como: **cliente ausente, endereço incorreto, recusa, ou área de risco**.</li>
                    <li>Em caso de **extravio ou roubo**, será dado um novo prazo para envio de nova mercadoria ou reembolso total.</li>
                    <li>**Retenção na SEFAZ:** A responsabilidade por taxas e impostos para liberação de mercadorias retidas na SEFAZ (Pessoa Jurídica) é do CLIENTE.</li>
                </ul>

                {/* Seção 7: Aceitação e Devolução */}
                <h2 className="text-2xl font-bold mt-6 mb-3 text-gray-800 border-b pb-1">7. Aceitação, Arrependimento e Devolução</h2>
                <p className="mb-2">
                    O Cliente deverá examinar o produto **imediatamente após a entrega**. Qualquer avaria na embalagem deve ser registrada no canhoto de recebimento.
                </p>
                <p className="mb-2 font-semibold">
                    Direito de Arrependimento (7 dias):
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-4">
                    <li>A solicitação deve ser feita em até **07 (sete) dias corridos** após o recebimento, pelo e-mail **suporte@soft-ecommerce.com**.</li>
                    <li>**Requisitos:** O produto NÃO PODE TER SIDO UTILIZADO e deve acompanhar nota fiscal, embalagem original e todos os acessórios/manual.</li>
                    <li>**Reembolso:** Será feito após análise do produto. Em cartão, o estorno pode ocorrer em até 2 faturas. Em boleto/depósito, o crédito será feito na conta do cliente em até 72 horas úteis.</li>
                </ul>
                <p className="mb-2 font-semibold">
                    Troca por Vício/Defeito:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-4">
                    <li>Toda solicitação de troca ou devolução deve ser comunicada por e-mail para **suporte@soft-ecommerce.com**.</li>
                    <li>A troca só será efetivada após o recebimento e **análise** do produto devolvido.</li>
                    <li>A ausência de nota fiscal ou indícios de mau uso/inadequação (mau uso, pino torto, oxidação) impedem a troca e anulam a garantia.</li>
                </ul>

                {/* Seção 8: Garantia */}
                <h2 className="text-2xl font-bold mt-6 mb-3 text-gray-800 border-b pb-1">8. Garantia</h2>
                <p className="mb-2">
                    A garantia contra defeito de fabricação é reservada pelo período legal de **90 dias**, podendo haver garantia contratual adicional, conforme informado na página do produto.
                </p>
                <p className="mb-2 font-semibold">
                    Procedimento de Garantia:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-4">
                    <li>O produto passará por **análise técnica** no prazo de **30 dias** (Art. 18 do CDC).</li>
                    <li>Em caso de **vício não sanado** em 30 dias, o cliente pode optar por substituição, restituição imediata ou abatimento proporcional.</li>
                    <li>**Atenção:** É responsabilidade do consumidor realizar o **backup** de arquivos antes do envio para manutenção. A garantia cobre apenas componentes de hardware.</li>
                </ul>
                <p className="mb-2 font-semibold">
                    A Garantia Não Abrange:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4 text-sm mb-4">
                    <li>Defeito por **manuseio inadequado, má instalação/montagem** (deve ser feita por técnico habilitado).</li>
                    <li>Uso inadequado, imprudente ou negligente, ou superaquecimento por falta de refrigeração.</li>
                    <li>Produto com **lacre rompido**, pino torto, ou que contenha visível oxidação/derramamento de líquido.</li>
                </ul>
            </div>
        </div>
    );
};

export default Terms;