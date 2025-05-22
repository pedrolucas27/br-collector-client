import { Button, Descriptions, Form, Input, message, Typography } from "antd";
import { useState } from "react";

const GetTagInfo = ({ connectionId }) => {
  const [response, setResponse] = useState();

  const getItemProperties = async ({ tag }) => {
    try {
      const result = await window.call.getItemProperties(connectionId, tag);
      setResponse(result);
    } catch (error) {
      message.error("Houve um erro na leitura do valor.");
    }
  };

  return (
    <>
      <Typography.Title level={4}>Parâmetros</Typography.Title>
      <Form onFinish={getItemProperties} layout="inline">
        <Form.Item label="Tag" name="tag" rules={[{ required: true, message: 'Digite uma tag' }]}>
          <Input />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">Detalhar</Button>
        </Form.Item>
      </Form>

      {response && (
        <Descriptions style={{ marginTop: 20 }} column={3}>
          <Descriptions.Item label="Tipo">{response.type}</Descriptions.Item>
          <Descriptions.Item label="Descrição">{response.description}</Descriptions.Item>
          <Descriptions.Item label="Pode Ler">{response.canread ? "Sim" : "Não"}</Descriptions.Item>
          <Descriptions.Item label="Pode Escrever">{response.canwrite ? "Sim" : "Não"}</Descriptions.Item>
          <Descriptions.Item label="Scan Rate">{`${response.scanrate}`}</Descriptions.Item>
          <Descriptions.Item label="Unidade de Engenharia">{response.engunit || "(vazio)"}</Descriptions.Item>
          <Descriptions.Item label="Faixa Alta">{response.highrange}</Descriptions.Item>
          <Descriptions.Item label="Faixa Baixa">{response.lowrange}</Descriptions.Item>
          <Descriptions.Item label="Eng. Máximo">{response.higheu}</Descriptions.Item>
          <Descriptions.Item label="Eng. Mínimo">{response.loweu}</Descriptions.Item>
        </Descriptions>
      )}
    </>
  );
};

export default GetTagInfo;
