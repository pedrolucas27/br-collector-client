import { Button, Descriptions, Form, Input, message, Typography } from "antd";
import { useState } from "react";

const ReadSimpleValue = ({ connectionId }) => {
  const [response, setResponse] = useState();

  const read = async ({ tag }) => {
    try {
      const { value } = await window.grpc.readCurrentValue(connectionId, tag);
      setResponse(value)
    } catch (error) {
      message.error("Houve um erro na leitura do valor.")
    }
  }

  return (
    <>
      <Typography.Title level={4}>Parâmetros</Typography.Title>
      <Form onFinish={read} layout="inline">
        <Form.Item label="Tag" name="tag" rules={[{ required: true, message: 'Digite uma tag' }]}>
          <Input />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">Ler</Button>
        </Form.Item>
      </Form>
      {
        response && (
          <Descriptions style={{ marginTop: 20 }}>
            <Descriptions.Item label="Valor lido">{response.value}</Descriptions.Item>
          </Descriptions>
        )
      }
    </>

  )
}

export default ReadSimpleValue
