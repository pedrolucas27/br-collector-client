import { useEffect, useState } from "react";

import { SearchOutlined } from '@ant-design/icons';

import { Alert, Button, Flex, Modal, Tooltip, Tree, message } from "antd";

const ElementTree = ({ connectionId, onNodeClick }) => {
    const [treeData, setTreeData] = useState([]);

    const [showTree, setShowTree] = useState(false)
    const [selectedNode, setSelectedNode] = useState("")

    const browseNode = async (path) => {
        try {
            const result = await window.call.browseNode(connectionId, path || "");
            return result.nodeList.map((node) => ({
                title: node.item,
                key: node.fullname,
                isLeaf: node.isleaf,
            }));
        } catch (error) {
            message.error("Erro ao carregar nós.");
            return [];
        }
    };

    const onLoadData = async (node) => {
        if (node.children) return;

        const children = await browseNode(node.key);

        setTreeData((origin) =>
            updateTreeData(origin, node.key, children)
        );
    };

    const updateTreeData = (list, key, children) =>
        list.map((node) => {
            if (node.key === key) {
                return {
                    ...node,
                    children,
                };
            }
            if (node.children) {
                return {
                    ...node,
                    children: updateTreeData(node.children, key, children),
                };
            }
            return node;
        });

    useEffect(() => {
        if (!connectionId) return;

        // Carrega o nó raiz quando há um novo connectionId
        (async () => {
            const rootNodes = await browseNode("");
            setTreeData(rootNodes);
        })();
    }, [connectionId]);

    const handleOk = () => {
        setShowTree(false)
        if (selectedNode) {
            onNodeClick(selectedNode)
        }
    }

    const cancel = () => {
        setShowTree(false);
        setSelectedNode("");
    }

    return (
        <Flex gap={10} vertical>
            <Tooltip title="Consultar Tags disponíveis.">
                <Button color="default" variant="filled" shape="circle" icon={<SearchOutlined />} onClick={() => setShowTree(true)} />
            </Tooltip>
            <Modal title="Adicionar Tag" okText="Adicionar" cancelText="Cancelar" open={showTree} okButtonProps={{ onClick: handleOk }} cancelButtonProps={{ onClick: cancel }}>
                <Flex vertical gap={30}>
                    <Alert type="info" message="Selecione uma tag na árvore e em seguida clique em adicionar." />
                    <Tree
                        treeData={treeData}
                        loadData={onLoadData}
                        defaultExpandAll={false}
                        onSelect={node => Array.isArray(node) ? setSelectedNode(node[0]) : node}
                    />
                </Flex>

            </Modal>
        </Flex>

    );
};

export default ElementTree;
