import React, { useState, useEffect } from "react";
import styled from "styled-components";

const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
`;

const Input = styled.input`
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ccc;
`;

const Button = styled.button`
  padding: 10px;
  border-radius: 4px;
  border: none;
  background-color: #0077ff;
  color: white;
  cursor: pointer;

  &:hover {
    background-color: #005ecc;
  }
`;

const Form = ({ onEdit, setOnEdit, createUser, updateUser }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dateBirth: "",
  });

  // Quando o usuário muda para edição, preencher os campos
  useEffect(() => {
    if (onEdit) {
      setFormData(onEdit);
    }
  }, [onEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (onEdit) {
      updateUser(onEdit.id, formData);
    } else {
      createUser(formData);
    }

    // Limpar formulário
    setFormData({ name: "", email: "", phone: "", dateBirth: "" });
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <Input
        type="text"
        name="name"
        placeholder="Nome"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <Input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <Input
        type="text"
        name="phone"
        placeholder="Telefone"
        value={formData.phone}
        onChange={handleChange}
        required
      />
      <Input
        type="date"
        name="dateBirth"
        placeholder="Data de Nascimento"
        value={formData.dateBirth}
        onChange={handleChange}
        required
      />
      <Button type="submit">{onEdit ? "Atualizar" : "Cadastrar"}</Button>
    </FormContainer>
  );
};

export default Form;
