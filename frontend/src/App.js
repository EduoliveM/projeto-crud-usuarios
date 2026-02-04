import GlobalStyle from "./styles/global";
import styled from "styled-components";
import Form from "./componets/Form.js";
import Grid from "./componets/grid.js";
import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

const Container = styled.div`
  width: 100%;
  max-width: 800px;
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
`;

const Title = styled.h2``;

function App() {
  const [users, setUsers] = useState([]);
  const [onEdit, setOnEdit] = useState(null);

  const getUsers = async () => {
    try {
      const res = await axios.get("http://localhost:8800/usuarios");

      setUsers(res.data.sort((a, b) => (a.name > b.name ? 1 : -1)));
    } catch (error) {
      console.log(error);
      toast.error("Erro ao buscar usuários.");
    }
  };

  const createUser = async (userData) => {
    try {
      await axios.post("http://localhost:8800/usuarios", userData);
      toast.success("Usuário criado com sucesso!");
      getUsers();
    } catch (error) {
      console.log(error);
      toast.error("Erro ao criar usuário.");
    }
  };

  // Atualizar usuário
  const updateUser = async (id, userData) => {
    try {
      await axios.put(`http://localhost:8800/usuarios/${id}`, userData);
      toast.success("Usuário atualizado com sucesso!");
      getUsers();
      setOnEdit(null); // limpa edição
    } catch (error) {
      console.log(error);
      toast.error("Erro ao atualizar usuário.");
    }
  };

  // Deletar usuário
  const deleteUser = async (id) => {
    if (window.confirm("Deseja realmente excluir este usuário?")) {
      try {
        await axios.delete(`http://localhost:8800/usuarios/${id}`);
        toast.success("Usuário deletado com sucesso!");
        getUsers();
      } catch (error) {
        console.log(error);
        toast.error("Erro ao deletar usuário.");
      }
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <>
      <GlobalStyle />
      <ToastContainer autoClose={3000} position="bottom-left" />

      <Container>
        <Title>Cadastro de Usuários</Title>
        <Form
          onEdit={onEdit}
          setOnEdit={setOnEdit}
          createUser={createUser}
          updateUser={updateUser}
        />
        <Grid
          users={users}
          setUsers={setUsers}
          deleteUser={deleteUser}
          setOnEdit={setOnEdit}
        />
      </Container>
    </>
  );
}

export default App;
