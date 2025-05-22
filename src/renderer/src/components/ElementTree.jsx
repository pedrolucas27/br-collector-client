import { Flex, Tree, Typography, message } from "antd";
import { useEffect, useState } from "react";

const ElementTree = ({ connectionId }) => {
    const [treeData, setTreeData] = useState([]);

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

    return (
        <Flex gap={10} vertical>
            <Typography.Title level={4}>Árvore de Elementos</Typography.Title>
            <Tree
                treeData={treeData}
                loadData={onLoadData}
                defaultExpandAll={false}
            />
        </Flex>

    );
};

export default ElementTree;
