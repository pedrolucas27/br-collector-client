import { useEffect, useMemo, useState } from 'react'

import { CheckOutlined, ReloadOutlined } from '@ant-design/icons'
import { Alert, Button, Card, Col, Empty, Flex, Form, Input, message, Row, Select } from 'antd'

import GetTagInfo from './components/GetTagInfo'
import ReadSimpleValue from './components/ReadSimpleValue'

const App = () => {
  const [form] = Form.useForm()

  const [serves, setServers] = useState([])
  const [connections, setConnections] = useState({})
  const [tabs, setTabs] = useState([])

  const [currentConnection, setCurrentConnection] = useState('')

  useEffect(() => {
    async function loadSerivces() {
      const result = await window.call.listBRCollectorServices("localhost")
      console.log(result)
    }

    loadSerivces()
  }, [])

  useEffect(() => {
    updateCurrentTabAfterAction()
  }, [tabs])

  const loadServers = async () => {
    try {
      const hostname = form.getFieldValue('host')
      const { nameList } = await window.call.listServers(hostname)

      if (Array.isArray(nameList)) {
        setServers(() => nameList.map((server) => ({ value: server, label: server })))
      }
    } catch (error) {
      console.log(error)
      message.error('Houve um erro ao tentar obter os servidores.')
    }
  }

  const addConnection = async () => {
    try {
      const { host, serverName } = form.getFieldsValue()
      const { connectionid } = await window.call.connect(host, serverName)

      if (connectionid) {
        setConnections((conns) => ({ ...conns, [connectionid]: { server: serverName } }))
        setTabs(prev => [...prev, { key: connectionid, tab: serverName }])
      }
    } catch (error) {
      console.log(error)
      message.error('Houve um erro ao tentar estabelecer a conexão.')
    }
  }

  const onOperationChange = (operationKey) => {
    const temp = { ...connections }
    if (temp[currentConnection]) {
      temp[currentConnection].currentOperation = operationKey
      setConnections(temp)
    }
  }

  const disconnect = async () => {
    if (currentConnection) {
      const result = await window.call.disconnect(currentConnection)
      if (result) {
        const newTabs = tabs.filter(({ key }) => key !== currentConnection)
        let temp = { ...connections }
        delete temp[currentConnection]

        setConnections(temp)
        setTabs(newTabs)
      }
    }
  }

  const updateCurrentTabAfterAction = () => {
    if (tabs.length > 0) {
      setCurrentConnection(tabs[tabs.length - 1].key)
    } else {
      setCurrentConnection('')
    }
  }

  const renderOperation = useMemo(() => {
    const conn = connections[currentConnection]
    if (!conn) return null

    switch (conn.currentOperation) {
      case 'READ_VALUE':
        return <ReadSimpleValue connectionId={currentConnection} />
      case 'DETAIL_ITEM':
        return <GetTagInfo connectionId={currentConnection} />
      default:
        return <></>
    }
  }, [connections, currentConnection])

  return (
    <div style={{ padding: 20 }}>
      <Flex vertical gap={20}>
        <Card title="Conexão" variant="outlined">
          <Form size="large" form={form}>
            <Row gutter={[12, 12]}>
              <Col span={8}>
                <Form.Item label="Host" name="host">
                  <Input
                    placeholder="x.x.x.x"
                    addonAfter={
                      <ReloadOutlined style={{ cursor: 'pointer' }} onClick={loadServers} />
                    }
                    onPressEnter={loadServers}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Servidor" name="serverName">
                  <Select placeholder="Escolha uma opção" options={serves} />
                </Form.Item>
              </Col>
              <Col span={4} style={{ textAlign: 'right' }}>
                <Form.Item>
                  <Button
                    color="green"
                    variant="solid"
                    icon={<CheckOutlined />}
                    onClick={addConnection}
                  >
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
        {Object.keys(connections).length !== 0 ? (
          <Card
            style={{ width: '100%' }}
            title="Conexões"
            tabList={tabs}
            activeTabKey={currentConnection}
            onTabChange={(conn) => setCurrentConnection(conn)}
            extra={
              <Button color="danger" variant="solid" onClick={disconnect}>
                Desconectar
              </Button>
            }
          >
            <Flex vertical gap={5}>
              <Flex gap={10} align="center">
                <label>Operações:</label>
                <Select
                  options={[
                    {
                      label: 'Ler valor',
                      value: 'READ_VALUE'
                    },
                    {
                      label: 'Detalhar item',
                      value: 'DETAIL_ITEM'
                    }
                  ]}
                  style={{ width: 200 }}
                  placeholder="Escolha uma opção"
                  onChange={onOperationChange}
                  value={connections[currentConnection]?.currentOperation}
                />
              </Flex>
              <div>{renderOperation}</div>
            </Flex>
          </Card>
        ) : (
          <Flex justify="center" align="center" style={{ marginTop: 50 }}>
            <Empty description="Nenhuma conexão estabelecida." />
          </Flex>
        )}
      </Flex>
    </div>
  )
}

export default App
