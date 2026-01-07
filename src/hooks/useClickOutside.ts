import { useEffect, RefObject, useCallback } from 'react';

/**
 * Custom hook to detect clicks outside of a referenced element
 * Useful for closing modals, dropdowns, popovers, etc.
 * 
 * @template T - Type of HTML element (defaults to HTMLElement)
 * @param {RefObject<T>} ref - React ref to the element
 * @param {Function} handler - Callback function when clicked outside
 * @param {boolean} enabled - Whether the listener is enabled (default: true)
 * 
 * @example
 * function Dropdown() {
 *   const [isOpen, setIsOpen] = useState(false);
 *   const dropdownRef = useRef<HTMLDivElement>(null);
 * 
 *   useClickOutside(dropdownRef, () => {
 *     setIsOpen(false);
 *   });
 * 
 *   return (
 *     <div ref={dropdownRef}>
 *       <button onClick={() => setIsOpen(!isOpen)}>Toggle</button>
 *       {isOpen && <div>Dropdown content</div>}
 *     </div>
 *   );
 * }
 */
export function useClickOutside<T extends HTMLElement = HTMLElement>(
  ref: RefObject<T>,
  handler: (event: MouseEvent | TouchEvent) => void,
  enabled: boolean = true
): void {
  const handleClickOutside = useCallback(
    (event: MouseEvent | TouchEvent) => {
      const el = ref?.current;

      // Do nothing if clicking ref's element or descendent elements
      if (!el || el.contains(event.target as Node)) {
        return;
      }

      // Call handler
      handler(event);
    },
    [ref, handler]
  );

  useEffect(() => {
    // Don't add listener if not enabled
    if (!enabled) {
      return;
    }

    // Add event listeners
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    // Cleanup function
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [handleClickOutside, enabled]);
}

/**
 * USAGE EXAMPLES:
 * 
 * // Example 1: Simple Dropdown
 * function Dropdown() {
 *   const [isOpen, setIsOpen] = useState(false);
 *   const dropdownRef = useRef<HTMLDivElement>(null);
 * 
 *   useClickOutside(dropdownRef, () => {
 *     setIsOpen(false);
 *   });
 * 
 *   return (
 *     <div ref={dropdownRef}>
 *       <button onClick={() => setIsOpen(!isOpen)}>
 *         Toggle Dropdown
 *       </button>
 *       {isOpen && (
 *         <div className="absolute mt-2 bg-white shadow-lg rounded">
 *           <div>Option 1</div>
 *           <div>Option 2</div>
 *         </div>
 *       )}
 *     </div>
 *   );
 * }
 * 
 * // Example 2: Modal
 * function Modal({ isOpen, onClose }) {
 *   const modalRef = useRef<HTMLDivElement>(null);
 * 
 *   useClickOutside(modalRef, onClose, isOpen);
 * 
 *   if (!isOpen) return null;
 * 
 *   return (
 *     <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
 *       <div ref={modalRef} className="bg-white p-8 rounded-lg">
 *         <h2>Modal Title</h2>
 *         <p>Modal content</p>
 *         <button onClick={onClose}>Close</button>
 *       </div>
 *     </div>
 *   );
 * }
 * 
 * // Example 3: Popover with conditional enabling
 * function Popover() {
 *   const [isOpen, setIsOpen] = useState(false);
 *   const popoverRef = useRef<HTMLDivElement>(null);
 * 
 *   // Only enable click outside when popover is open
 *   useClickOutside(popoverRef, () => {
 *     setIsOpen(false);
 *   }, isOpen);
 * 
 *   return (
 *     <div className="relative">
 *       <button onClick={() => setIsOpen(!isOpen)}>
 *         Show Popover
 *       </button>
 *       {isOpen && (
 *         <div ref={popoverRef} className="absolute top-full mt-2">
 *           Popover content
 *         </div>
 *       )}
 *     </div>
 *   );
 * }
 * 
 * // Example 4: Search with Results Dropdown
 * function SearchWithDropdown() {
 *   const [query, setQuery] = useState('');
 *   const [results, setResults] = useState<string[]>([]);
 *   const [isOpen, setIsOpen] = useState(false);
 *   const searchRef = useRef<HTMLDivElement>(null);
 * 
 *   useClickOutside(searchRef, () => {
 *     setIsOpen(false);
 *   });
 * 
 *   const handleSearch = (value: string) => {
 *     setQuery(value);
 *     // Fetch results...
 *     setIsOpen(true);
 *   };
 * 
 *   return (
 *     <div ref={searchRef} className="relative">
 *       <input
 *         value={query}
 *         onChange={(e) => handleSearch(e.target.value)}
 *         placeholder="Search..."
 *       />
 *       {isOpen && results.length > 0 && (
 *         <div className="absolute top-full w-full bg-white shadow-lg">
 *           {results.map((result, i) => (
 *             <div key={i}>{result}</div>
 *           ))}
 *         </div>
 *       )}
 *     </div>
 *   );
 * }
 * 
 * // Example 5: Context Menu
 * function ContextMenu() {
 *   const [isOpen, setIsOpen] = useState(false);
 *   const [position, setPosition] = useState({ x: 0, y: 0 });
 *   const menuRef = useRef<HTMLDivElement>(null);
 * 
 *   useClickOutside(menuRef, () => {
 *     setIsOpen(false);
 *   });
 * 
 *   const handleContextMenu = (e: React.MouseEvent) => {
 *     e.preventDefault();
 *     setPosition({ x: e.clientX, y: e.clientY });
 *     setIsOpen(true);
 *   };
 * 
 *   return (
 *     <>
 *       <div onContextMenu={handleContextMenu}>
 *         Right-click me
 *       </div>
 *       {isOpen && (
 *         <div
 *           ref={menuRef}
 *           className="fixed bg-white shadow-lg rounded"
 *           style={{ top: position.y, left: position.x }}
 *         >
 *           <div>Option 1</div>
 *           <div>Option 2</div>
 *         </div>
 *       )}
 *     </>
 *   );
 * }
 */