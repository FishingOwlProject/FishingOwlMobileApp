
export type PackingItem = {
  id: string;
  name: string;
  quantity: number;
  isPacked: boolean;
};

export type PackingList = {
  id: string;
  name: string;
  items: PackingItem[];
  createdAt: string;
};
