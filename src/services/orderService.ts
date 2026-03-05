export const filterOrdersService = (items: any[]) => {
  const filteredOrders = items.filter(
    (order) => !order.OrderBlocks.some((block: any) => block.LineNo % 3 === 0),
  );

  return filteredOrders;
};
