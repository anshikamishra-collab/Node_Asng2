export const filterOrdersService = (items: any[]) => {
  // Filter out orders where ANY LineNo is divisible by 3
  const filteredOrders = items.filter(
    (order) => !order.OrderBlocks.some((block: any) => block.LineNo % 3 === 0)
  );

  return filteredOrders;
};
