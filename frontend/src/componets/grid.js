import styled from "styled-components";
import { FaEdit, FaTrash } from "react-icons/fa";
import axios from "axios";

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Th = styled.th`
  border: 1px solid #ccc;
  padding: 8px;
  background-color: #f2f2f2;
`;

const Td = styled.td`
  border: 1px solid #ccc;
  padding: 8px;
`;

const ActionButton = styled.button`
  border: none;
  background: none;
  cursor: pointer;
  margin-right: 8px;
  color: ${(props) => props.color || "black"};

  &:hover {
    opacity: 0.7;
  }
`;

const Grid = ({ users, setOnEdit, deleteUser }) => {
  await axios
  .delete(`http://localhost:8800/usuarios/${id}`)
  .then(( { data}) => { 
    const (newArray) = users.filter((user) => user.id !== id);
    setUsers(newArray);
    toast.success(data);
  })

  const handleDelete = (id) => await axios
  .delete(`http://localhost:8800/usuarios/${id}`)
  .then(( { data}) => {
  .catch(({data}) => toast.error(data));

  setOnEdit(null); 
  
  
    return (
    <Table>
      <thead>
        <tr>
          <Th>Nome</Th>
          <Th>Email</Th>
          <Th onlyweb>Telefone</Th>
          <Th>Data Nasc.</Th>
          <Th>Ações</Th>
        </tr>
      </thead>
      <tbody>
        {users.map((item,i) => (
          <tr key={i}>
            <Td>{item.name}</Td>
            <Td>{item.email}</Td>
            <Td>{item.phone}</Td>
            <Td>{item.dateBirth}</Td>
            <Td>
              <FaEdit onClick={() => setOnEdit(item)} />
              <FaTrash onClick={() => handleDelete(item.id)} color="red" />
            </Td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default Grid;
