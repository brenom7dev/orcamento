import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import InputComponent from "../../components/InputComponent";
import ButtonComponent from "../../components/ButtonComponent";
import { StatusOrcamento } from "../../types/StatusOrcamento";
import { Picker } from "@react-native-picker/picker";
import { orcamentoStorage } from "../../storage/orcamentoStorage";
import { styles } from "./style";
import LoadingComponent from "../../components/LoadingComponent";
import InfoComponent from "../../components/InfoComponent";

const OrcamentosView = ({ route, navigation }: any) => {
  const { orcamento } = route.params ?? {};

  const [titulo, setTitulo] = useState("");
  const [cliente, setCliente] = useState("");
  const [percDesconto, setPercDesconto] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [orcamentoId, setOrcamentoId] = useState("");
  const [statusOrcamento, setStatusOrcamento] = useState(
    StatusOrcamento.Rascunho,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [dataCriacao, setDataCriacao] = useState<Date>(new Date());
  const [infoVisible, setInfoVisible] = useState(false);
  const [infoTitulo, setInfoTitulo] = useState("");
  const [infoMensagem, setInfoMensagem] = useState("");
  const [infoErro, setInfoErro] = useState(false);

  const pegarDataAtual = (): Date => {
    return new Date();
  };

  useEffect(() => {
    if (!orcamento) return;

    setIsEditing(true);
    setOrcamentoId(orcamento.id);
    setTitulo(orcamento.titulo || "");
    setCliente(orcamento.cliente || "");
    setPercDesconto(orcamento.percentualDesconto?.toString() || "");
    setStatusOrcamento(orcamento.status || StatusOrcamento.Rascunho);
    setDataCriacao(
      orcamento.dataCriacao ? new Date(orcamento.dataCriacao) : new Date(),
    );
  }, []);

  const mostrarInfo = (titulo: string, mensagem: string, erro = false) => {
    setInfoTitulo(titulo);
    setInfoMensagem(mensagem);
    setInfoErro(erro);
    setInfoVisible(true);
  };

  const salvarOrcamento = async () => {
    if (!titulo.trim() || !cliente.trim() || !percDesconto?.trim()) {
      return mostrarInfo("Erro", "preencha todos os dados!", true);
    }

    setIsLoading(true);

    const payload = {
      id: orcamentoId,
      titulo,
      cliente,
      status: statusOrcamento,
      percentualDesconto: Number(percDesconto),
      dataCriacao: dataCriacao,
      itens: [],
    };

    await orcamentoStorage.update(payload);
    setIsLoading(false);

    navigation.goBack();
  };

  const addOrcamento = async () => {
    if (!titulo.trim() || !cliente.trim() || !percDesconto) {
      mostrarInfo("Error!", "Preencha todos os dados!", true);
      return;
    }

    setIsLoading(true);

    const payload = {
      id: Math.random().toString().substring(2),
      titulo,
      cliente,
      status: StatusOrcamento.Rascunho,
      percentualDesconto: Number(percDesconto),
      dataCriacao: pegarDataAtual(),
      itens: [],
    };

    await orcamentoStorage.add(payload);
    mostrarInfo("Sucesso", "Sucesso ao adicionar um orçamento");

    setIsLoading(false);

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={{ gap: 30, marginTop: 10, alignItems: "center" }}>
        <InputComponent
          placeHolder="Titulo"
          value={titulo}
          onChangeText={setTitulo}
          style={{ width: 350 }}
        ></InputComponent>
        <InputComponent
          placeHolder="Cliente"
          value={cliente}
          onChangeText={setCliente}
          style={{ width: 350 }}
        ></InputComponent>
        <InputComponent
          placeHolder="Percentual de desconto"
          value={percDesconto}
          onChangeText={setPercDesconto}
          style={{ width: 350 }}
          keyboardType="numeric"
        ></InputComponent>
        {isEditing && (
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={statusOrcamento}
              onValueChange={(value) =>
                setStatusOrcamento(Number(value) as StatusOrcamento)
              }
              style={{ flex: 1 }}
            >
              {Object.values(StatusOrcamento)
                .filter((v) => typeof v === "string")
                .map((status) => (
                  <Picker.Item
                    key={status}
                    label={status as string}
                    value={
                      StatusOrcamento[status as keyof typeof StatusOrcamento]
                    }
                  />
                ))}
            </Picker>
          </View>
        )}
        {isEditing && dataCriacao && (
          <Text>
            Data de criação: {dataCriacao.toLocaleDateString("pt-BR")}
          </Text>
        )}
        <ButtonComponent
          title={isEditing ? "Salvar alterações" : "Adicionar novo orçamento"}
          onPress={isEditing ? salvarOrcamento : addOrcamento}
        ></ButtonComponent>
      </View>
      <InfoComponent
        titulo={infoTitulo}
        mensagem={infoMensagem}
        isErro={infoErro}
        visible={infoVisible}
        onClose={() => setInfoVisible(false)}
      />
      <LoadingComponent isLoading={isLoading} />
    </View>
  );
};

export default OrcamentosView;
