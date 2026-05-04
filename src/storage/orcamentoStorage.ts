import AsyncStorage from "@react-native-async-storage/async-storage";
import { StatusOrcamento } from "../types/StatusOrcamento";
import { Orcamento } from "../interfaces/Orcamento";

const STORAGE_KEY = "@adicionar:orcamento";

async function get(): Promise<Orcamento[]> {
  try {
    const storage = await AsyncStorage.getItem(STORAGE_KEY);

    if (!storage) return [];

    const parsed: Orcamento[] = JSON.parse(storage);

    return parsed.map((item) => ({
      ...item,
      dataCriacao: new Date(item.dataCriacao),
    }));
  } catch (error) {
    throw new Error("ORCAMENTOS_GET: " + error);
  }
}

async function getByStatus(status: StatusOrcamento): Promise<Orcamento[]> {
  const itens = await get();

  return itens.filter((item) => item.status === status);
}

async function search(name: string): Promise<Orcamento[]> {
  const itens = await get();

  const term = name.toLocaleUpperCase();

  return itens.filter(
    (item) =>
      item.cliente.toLocaleUpperCase().includes(term) ||
      item.titulo.toLocaleUpperCase().includes(term),
  );
}

const getFiltered = async (
  statusFilter: string[],
  ordenacao: string,
): Promise<Orcamento[]> => {
  let itens = await get();

  if (statusFilter.length > 0) {
    const statusNumericos = statusFilter.map(
      (label) => StatusOrcamento[label as keyof typeof StatusOrcamento],
    );

    itens = itens.filter((item) => statusNumericos.includes(item.status));
  }

  switch (ordenacao) {
    case "Mais recente":
      itens.sort(
        (a, b) =>
          new Date(b.dataCriacao).getTime() - new Date(a.dataCriacao).getTime(),
      );
      break;
    case "Mais antigo":
      itens.sort(
        (a, b) =>
          new Date(a.dataCriacao).getTime() - new Date(b.dataCriacao).getTime(),
      );
      break;
    case "Maior valor":
      itens.sort(
        (a, b) => (b.percentualDesconto ?? 0) - (a.percentualDesconto ?? 0),
      );
      break;
    case "Menor valor":
      itens.sort(
        (a, b) => (a.percentualDesconto ?? 0) - (b.percentualDesconto ?? 0),
      );
      break;
  }

  return itens;
};

async function save(items: Orcamento[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    throw new Error("ORCAMENTOS_SAVE: " + error);
  }
}

async function add(newItem: Orcamento): Promise<Orcamento[]> {
  const items = await get();
  const updatedItems = [...items, newItem];
  await save(updatedItems);

  return updatedItems;
}

async function update(item: Orcamento): Promise<Orcamento[]> {
  if (!item.id) throw new Error("ORCAMENTO_ERROR: ID não fornecido!");

  const items = await get();

  const updatedItems = items.map((orcamento) =>
    orcamento.id === item.id ? item : orcamento,
  );

  await save(updatedItems);

  return updatedItems;
}

async function remove(item: Orcamento): Promise<Orcamento[]> {
  if (!item.id) throw new Error("ORCAMENTO_ERROR!");

  const items = await get();

  const updatedItems = items.filter((orcamento) => orcamento.id !== item.id);

  await save(updatedItems);

  return updatedItems;
}

async function removeAll(): Promise<void> {
  await AsyncStorage.clear();
}

export const orcamentoStorage = {
  get,
  add,
  update,
  remove,
  removeAll,
  search,
  getFiltered,
};
