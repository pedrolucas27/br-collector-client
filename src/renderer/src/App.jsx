import { CheckOutlined, ReloadOutlined } from '@ant-design/icons'
import { Alert, Button, Card, Col, Flex, Form, Input, Row, Select } from 'antd'
import { useState } from 'react'

const tabList = [
  {
    key: 'tab1',
    tab: 'tab1'
  },
  {
    key: 'tab2',
    tab: 'tab2'
  }
]

const contentList = {
  tab1: <p>content1</p>,
  tab2: <p>content2</p>
}

const options = [
  {
    label: 'Ler valor',
    value: 'READ_VALUE'
  },
  {
    label: 'Detalhar item',
    value: 'DETAIL_ITEM'
  }
]

function App() {
  const [activeTabKey1, setActiveTabKey1] = useState('tab1')

  const onTab1Change = (key) => {
    setActiveTabKey1(key)
  }

  // const ipcHandle = () => window.electron.ipcRenderer.send('ping')

  return (
    <div style={{ padding: 20 }}>
      <Flex vertical gap={20}>
        <Card title="Conexão" variant="outlined">
          <Form size="large">
            <Row gutter={[12, 12]}>
              <Col span={8}>
                <Form.Item label="Host" name="host">
                  <Input
                    placeholder="x.x.x.x"
                    addonAfter={<ReloadOutlined style={{ cursor: 'pointer' }} />}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Servidor" name="serverName">
                  <Select placeholder="Escolha uma opção" />
                </Form.Item>
              </Col>
              <Col span={4} style={{ textAlign: 'right' }}>
                <Form.Item>
                  <Button color="green" variant="solid" icon={<CheckOutlined />}>
                    Conectar
                  </Button>
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Card>
        <Alert
          showIcon
          message="Para realizar consultas, é necessário estabelecer uma conexão com um servidor OPC."
        />
        <Card
          style={{ width: '100%' }}
          title="Conexões"
          tabList={tabList}
          activeTabKey={activeTabKey1}
          onTabChange={onTab1Change}
        >
          <Flex gap={10} align="center">
            <label>Operações:</label>
            <Select options={options} style={{ width: 200 }} placeholder="Escolha uma opção" />
          </Flex>
          {contentList[activeTabKey1]}
        </Card>
      </Flex>
    </div>
  )
}

export default App
