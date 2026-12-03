export interface User {
  age: string;
  firstName: string;
  id: number;
  address: string;
  gender: string;
  edit: string;
  delete: string;
}
export const UserColumns = [
  {
    key: 'id',
    type: 'number',
    label: 'id',
  },
  {
    key: 'firstName',
    type: 'text',
    label: 'First Name',
  },
  {
    key: 'address',
    type: 'text',
    label: 'address',
  },
  {
    key: 'age',
    type: 'number',
    label: 'age',
  },
  {
    key: 'gender',
    type: 'text',
    label: 'gender',
  },
  {
    key: 'edit',
    type: 'edit',
    label: 'edit',
  },
  {
    key: 'delete',
    type: 'delete',
    label: 'delete',
  },
];
