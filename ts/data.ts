/* exported data */
interface Data {
  logs: DiveLog[];
  editing: null | DiveLog;
  nextEntryId: number;
  favorites: Favorite[];
}

const data: Data = readData();

function writeData(): void {
  const dataJSON = JSON.stringify(data);

  localStorage.setItem('dataJSON', dataJSON);
}

function readData(): Data {
  const stringJSON = localStorage.getItem('dataJSON');
  if (stringJSON) {
    const savedData = JSON.parse(stringJSON);
    // Data saved before favorites existed has no favorites list yet
    if (!Array.isArray(savedData.favorites)) savedData.favorites = [];
    return savedData;
  }
  return {
    logs: [],
    editing: null,
    nextEntryId: 1,
    favorites: [],
  };
}
