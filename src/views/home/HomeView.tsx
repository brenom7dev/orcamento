import { StatusBar } from "expo-status-bar";
import { Text, View, FlatList, TouchableOpacity, Alert } from "react-native";
import ButtonComponent from "../../components/ButtonComponent/index";
import HeaderComponent from "../../components/HeaderComponent";
import CardComponent from "../../components/CardComponent";
import InputComponent from "../../components/InputComponent";
import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useEffect, useState } from "react";
import { orcamentoStorage } from "../../storage/orcamentoStorage";
import { Orcamento } from "../../interfaces/Orcamento";
import ModalComponent from "../../components/ModalComponent";
import LoadingComponent from "../../components/LoadingComponent";
import InfoComponent from "../../components/InfoComponent";
import { styles } from "./styles";
import { useFocusEffect } from "@react-navigation/native";
import { CheckBox } from "@rneui/themed";

export default function HomeView({ navigation }: any) {
  const [itens, setItens] = useState<Orcamento[]>([]);
  const [isModalVisible, setModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [infoVisible, setInfoVisible] = useState(false);
  const [infoTitulo, setInfoTitulo] = useState("");
  const [infoMensagem, setInfoMensagem] = useState("");
  const [infoErro, setInfoErro] = useState(false);
  const [checkedStatus, setCheckedStatus] = useState<string[]>([]);
  const [sort, setSort] = useState<string>("Mais recente");
  const [checked, setChecked] = React.useState(true);
  const toggleCheckbox = () => setChecked(!checked);

  const SORT = ["Mais recente", "Mais antigo", "Maior valor", "Menor valor"];

  type StatusOptions = {
    label: string;
    color: string;
    bg: string;
    dot: string;
  };

  const STATUS: StatusOptions[] = [
    { label: "Rascunho", bg: "#E5E7EB", color: "#6B7280", dot: "#9CA3AF" },
    { label: "Enviado", bg: "#DBEAFE", color: "#2563EB", dot: "#2563EB" },
    { label: "Aprovado", bg: "#DCFCE7", color: "#16A34A", dot: "#319154df" },
    { label: "Recusado", bg: "#FEE2E2", color: "#DC2626", dot: "#DC2626" },
  ];

  useFocusEffect(
    useCallback(() => {
      getOrcamentos();
    }, []),
  );

  const toggleStatus = (label: string) => {
    setCheckedStatus((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label],
    );
  };

  const getOrcamentos = async () => {
    try {
      const itens = await orcamentoStorage.get();
      setItens(itens);
    } catch (err) {
      console.log(`error: ${err}`);
    }
  };

  const getOrcamentosByFilter = async (
    statusFiltro: string[],
    ordenacao: string,
  ) => {
    try {
      const resultado = await orcamentoStorage.getFiltered(
        statusFiltro,
        ordenacao,
      );
      setItens(resultado);
    } catch (err) {
      console.log(`error: ${err}`);
    }
  };

  const excluirOrcamento = async (item: Orcamento) => {
    setIsLoading(true);
    await orcamentoStorage.remove(item);
    mostrarInfo("Sucesso!", "tudo certo ao excluir");
    setIsLoading(false);
    await getOrcamentos();
  };

  const abrirModalEditar = (item: Orcamento) => {
    navigation.navigate("Orcamentos", {
      orcamento: {
        ...item,
        dataCriacao:
          item.dataCriacao instanceof Date
            ? item.dataCriacao.toISOString()
            : item.dataCriacao,
      },
    });
  };

  const fecharModal = () => {
    setModalVisible(false);
  };

  const mostrarInfo = (titulo: string, mensagem: string, erro = false) => {
    setInfoTitulo(titulo);
    setInfoMensagem(mensagem);
    setInfoErro(erro);
    setInfoVisible(true);
  };

  const confirmarExclusao = (item: Orcamento) => {
    Alert.alert(
      "Excluir orçamento",
      `Tem certeza que deseja excluir "${item.titulo}"?`,
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => excluirOrcamento(item),
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <HeaderComponent
        nome="Wendell"
        qtdRegistros={itens.length}
        onPressNovo={() => navigation.navigate("Orcamentos")}
      ></HeaderComponent>
      <View style={styles.search}>
        <InputComponent
          placeHolder="Titulo ou Cliente"
          style={{ width: 350 }}
          iconName="search"
          onChangeText={async (text) => {
            const results = await orcamentoStorage.search(text);
            setItens(results);
          }}
        ></InputComponent>
        <TouchableOpacity
          style={styles.options}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="options" size={20} color={"#2AA1D9"} />
        </TouchableOpacity>
      </View>
      <FlatList
        data={itens}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CardComponent
            titulo={item.titulo}
            cliente={item.cliente}
            status={item.status}
            valor={item.percentualDesconto ?? 0}
            onPressExcluir={() => confirmarExclusao(item)}
            onPressEditar={() => abrirModalEditar(item)}
          ></CardComponent>
        )}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={() => (
          <Text style={styles.emptyText}>Nenhum item cadastrado</Text>
        )}
      />
      <ModalComponent
        visible={isModalVisible}
        onClose={() => fecharModal()}
        title="Filtrar e Ordernar"
      >
        <View>
          <Text style={{ fontWeight: "bold" }}>Status:</Text>
          {STATUS.map((item) => (
            <View key={item.label} style={styles.row}>
              <CheckBox
                checked={checkedStatus.includes(item.label)}
                onPress={() => toggleStatus(item.label)}
                iconType="material-community"
                checkedIcon="checkbox-marked"
                uncheckedIcon="checkbox-blank-outline"
                checkedColor="blue"
              />

              <View
                style={{
                  backgroundColor: item.bg,
                  elevation: 0,
                  width: 120,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 4,
                  paddingHorizontal: 8,
                  paddingVertical: 4,
                }}
              >
                <View style={[styles.dot, { backgroundColor: item.dot }]} />
                <Text style={{ fontWeight: "bold", color: item.color }}>
                  {item.label}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <Text style={{ fontWeight: "bold" }}>Ordenar por:</Text>

        <View style={{ marginTop: 15 }}>
          {SORT.map((item) => (
            <View key={item} style={styles.row}>
              <CheckBox
                checked={sort === item}
                onPress={() => setSort(item)}
                iconType="material-community"
                checkedIcon="radiobox-marked"
                uncheckedIcon="radiobox-blank"
                checkedColor="#2563EB"
                containerStyle={{
                  padding: 0,
                  margin: 0,
                  backgroundColor: "transparent",
                  borderWidth: 0,
                }}
              />
              <Text>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.buttons}>
          <ButtonComponent
            title="Resetar Filtros"
            style={styles.buttonReset}
            onPress={async () => {
              fecharModal();
              await getOrcamentosByFilter([], "Mais recente");
              setCheckedStatus([]);
              setSort("Mais recente");
            }}
          ></ButtonComponent>
          <ButtonComponent
            title="Aplicar"
            onPress={async () => {
              fecharModal();
              await getOrcamentosByFilter(checkedStatus, sort);
            }}
            style={{ width: 130 }}
          ></ButtonComponent>
        </View>
      </ModalComponent>
      <InfoComponent
        titulo={infoTitulo}
        mensagem={infoMensagem}
        isErro={infoErro}
        visible={infoVisible}
        onClose={() => setInfoVisible(false)}
      />
      <StatusBar style="auto" />
      <LoadingComponent isLoading={isLoading} />
    </View>
  );
}
